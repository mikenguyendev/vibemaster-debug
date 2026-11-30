# Kế hoạch VibeMaster Debug 0.6

**Mục tiêu một câu:** mọi bằng chứng do script quan sát và ghi lại, không do model tự khai; và có bộ bằng chứng công khai đầu tiên trên dự án mã nguồn mở thật.

Bản 0.6 cố ý hẹp. Nó trả lời hai phản hồi của nhà đầu tư ("thiếu bằng chứng thực chiến", "không có moat") bằng cách làm mạnh đúng hai điểm mà claude-security của Anthropic không làm: lỗi logic không thuộc bảo mật, và xác minh bằng thực thi.

## Tiến độ (2026-11-29, đã phát hành 0.6.0-rc.1)

- **W1 xong:** `vmd prove` (verifier và `--lane` cho fixer), `proof: driver` mặc định, cột *Proof* và mục "Red tests the driver refuted" trong `REPORT.md`. Chạy lại các lần chạy đã lưu của seeded-bugs: 13/15 red test được driver quan sát, mọi lỗi medium/high vẫn confirmed (10/10). Giới hạn còn lại: test phải nằm trong package (Go, Rust) bị từ chối.
- **W2 xong:** `fingerprint`, `symbol`, `vmd compare`.
- **W4 xong:** `vmd init --sandbox`, `vmd sandbox build`, `vmd exec`, `vmd prove --sandbox`; thử thật trên macOS (Colima) và Linux (CI, Docker và Podman).
- **W5 xong:** `vmd export --format sarif` (và `--uri-prefix`), hợp lệ theo schema SARIF 2.1.0, GitHub code scanning nhận và xử lý không lỗi.
- **W3:** benchmark pallets/click, xem `examples/oss-benchmarks/click/`. **Không thể gửi báo cáo lên click:** Pallets đóng ngay mọi issue/PR do AI tạo. 2 trong 6 ứng viên mạnh nhất đã có người báo và bị từ chối. Ghi chú review cho người dùng: `examples/oss-benchmarks/click/review/`. Tiêu chí 3 cần một dự án khác, chọn sau khi đã đọc chính sách AI của dự án đó.
- **Benchmark yargs (W3 cho tiêu chí 3, kiêm benchmark #2 JS/TS của W6):** đã đăng ký trước và chạy xong, xem `examples/oss-benchmarks/yargs/`. 10 lỗi medium khác nhau, đều tái hiện trên 18.2.0; 8 lỗi chưa ai báo. Chính sách AI của yargs cho phép người dùng tự kiểm tra, tự viết và gửi issue. Chưa gửi.
- **W6:** đã phát hành pre-release **0.6.0-rc.1**. Trạng thái các tiêu chí ở mục 3:
  1. đạt: `proof: driver` là mặc định;
  2. đạt: seeded-bugs chạy lại từ đầu, 10/10, 14/14 red test được driver quan sát, mọi lỗi medium/high là `driver-observed` (`examples/seeded-bugs/run-0.6/`);
  3. **chưa đạt:** đã có 2 benchmark công bố đầy đủ (click, yargs), nhưng chưa gửi báo cáo upstream nào. 10 lỗi yargs chờ người dùng tự kiểm tra, tự viết và gửi;
  4. đạt: job CI `sandbox-linux` chạy `vmd exec` và `prove --sandbox` trên Ubuntu với Docker và Podman; macOS đã thử với Colima;
  5. đạt: SARIF của seeded-bugs upload lên code scanning của repo này, xử lý không lỗi, 12 alert đúng file và dòng; analysis thử đã xóa;
  6. đạt: vẫn chỉ dùng thư viện chuẩn, CI xanh.
- **Phát hành 0.6.0** khi tiêu chí 3 đạt (ít nhất 3 báo cáo đã gửi).

## 0. Phát hiện khi đọc code: lời hứa "Every bug proven" hiện dựa vào lời khai của model

- `ran_red()` ([vmd.py:1294](../skills/vibemaster-debug/scripts/vmd.py)) chấp nhận một red test khi verdict có `"ran": true` và có `failing_assertion`. Cả hai trường đều do agent tự viết.
- `vmd merge` coi đó là bằng chứng mạnh nhất (`evidence = "red_test"`). Driver không chạy lại lệnh test, không xem exit code, không kiểm tra rằng test fail trên code hiện tại.
- Hệ quả: một model sai, hoặc một model "chiều lòng" người dùng, có thể khai một assertion mà nó chưa từng thấy. Hiện không có cơ chế nào bắt được trường hợp này.

Vì vậy phần **W1 làm trước benchmark**. Bằng chứng công khai phải là bằng chứng mà driver tự quan sát được, nếu không thì benchmark cũng chỉ là lời model khai, chỉ khác ở chỗ được công bố.

## 1. Các hạng mục

### W1. Driver tự kiểm chứng bằng chứng (`vmd prove`)

**Làm gì**
- Lệnh mới `vmd prove [unit|--all]`: với mỗi verdict có `red_test`, driver tự chạy lại `red_test.command` và ghi kết quả vào `.vmd/proof/<id>.json`, gồm exit code, thời gian chạy, 4 KB cuối của output, sha256 của file test, commit và trạng thái tree.
- Trạng thái của mỗi bằng chứng:
  - `red_observed`: exit code khác 0 **và** output chứa `failing_assertion` (sau khi chuẩn hóa khoảng trắng);
  - `green`: test pass, tức là lời khai sai;
  - `error`: lỗi collect, import hoặc build, không phải assertion fail. Nhận diện bằng exit code của từng runner (pytest 2/4/5, jest "Test suite failed to run", go "build failed" và tương tự);
  - `flaky`: chạy 2 lần cho 2 kết quả khác nhau;
  - `refused`: lệnh không qua được kiểm tra an toàn.
- **Kiểm tra an toàn lệnh:** không dùng shell (`shlex.split`, `subprocess` không có `shell=True`). Chương trình phải nằm trong allowlist runner (dùng lại danh sách trong `CLAUDE_TESTS` và [test-adapters.md](../skills/vibemaster-debug/references/test-adapters.md)). File test phải nằm trong `.vmd/tmp/`.
- **"Fail trên code hôm nay":** trước khi chạy, kiểm tra `git status --porcelain` (bỏ qua `.vmd/`). Nếu tree đang bị sửa thì từ chối, hoặc ghi rõ là tree bẩn.
- **Fixer:** `vmd prove --lane L01` chạy test của từng finding hai lần, trên commit gốc (phải đỏ) và trên worktree của lane (phải xanh). Kết quả được ghi lại.
- **`merge` và `REPORT.md`:** thêm cấu hình `proof` với hai giá trị `"driver"` (mặc định của 0.6) và `"agent"` (cách cũ). Ở chế độ `driver`, một red test chỉ được tính khi trạng thái là `red_observed`. Báo cáo có cột *Proof*, phân biệt `driver-observed` với `agent-reported`. Lời khai bị bác (trạng thái `green` hoặc `error`) được liệt kê riêng, kèm tên vai trò và model đã khai.
- **SKILL.md:** thêm bước `vmd prove --all` sau verifier và trước verifier2, vì một claim có test bị bác sẽ được chuyển sang nhánh evidence hoặc verifier2.

**Xong khi**
- Chạy lại ví dụ seeded-bugs vẫn đạt 10/10, và mọi lỗi medium/high đều ở trạng thái `driver-observed`.
- Có unit test cho từng trạng thái, dùng lệnh giả bằng `python3 -c ...`.
- Không thêm thư viện ngoài, CI xanh trên Python 3.9, 3.11 và 3.13.

**Ước lượng:** 3–4 ngày làm việc.

### W2. Dấu vân tay lỗi và so sánh giữa các lần chạy (`vmd compare`)

**Làm gì**
- Mỗi finding trong `findings.json` có thêm trường `fingerprint`, tính bằng sha1 của:
  - `category`;
  - đường dẫn file chính;
  - symbol bao quanh, lấy từ `locations[0].symbol` hoặc từ phân tích cú pháp sẵn có;
  - dòng code tại vị trí chính, đã chuẩn hóa.

  Fingerprint không phụ thuộc số dòng và tiêu đề, nên không đổi khi code xung quanh dịch chuyển hoặc khi model viết lại tiêu đề.
- Lệnh `vmd compare A/findings.json B/findings.json` liệt kê ba nhóm: chỉ có ở A, chỉ có ở B, có ở cả hai. Khi không khớp chính xác, lệnh dùng khóa phụ là symbol + category.
- Cùng một cơ chế phục vụ ba việc:
  - so sánh hai nhánh của benchmark (có và không có context);
  - so sánh hai lần quét (lỗi mới, lỗi đã hết, lỗi còn mở);
  - làm `partialFingerprints` cho SARIF ở W5.

**Giới hạn ghi rõ trong tài liệu:** đổi tên file hoặc đổi tên hàm sẽ làm fingerprint thay đổi.

**Ước lượng:** 2 ngày.

### W3. Benchmark mã nguồn mở #1 (dùng W1 và W2)

**Đăng ký trước, rồi mới chạy.** Trước khi tốn token, commit một file `examples/oss-benchmarks/<project>/PREREGISTRATION.md` ghi:
- dự án và commit SHA;
- level và phạm vi;
- model của từng vai trò;
- trần chi phí;
- hai nhánh chạy;
- tiêu chí đếm.

Làm vậy thì không ai có thể nói rằng kết quả được chọn lọc sau khi đã chạy.

**Chọn dự án:** đọc chính sách đóng góp và chính sách AI trước (Pallets cấm báo cáo do AI tạo, xem benchmark click); đang hoạt động, Python và/hoặc JS/TS, 10.000–60.000 dòng, có test suite chạy được, có CONTRIBUTING chào đón bản sửa lỗi từ bên ngoài. Người dùng chọn 1 dự án trong 3 ứng viên và đặt trần chi phí. Đây chính là thẻ "Benchmark VibeMaster on a real open-source project" đã đề xuất.

**Chạy**
- Nhánh (a): mặc định, có `--contracts` và context.
- Nhánh (b): `context_items: 0`, không có `--contracts`.
- Mỗi nhánh đều chạy `vmd prove --all`, sau đó `vmd compare (a) (b)`.

**Công bố trong `examples/oss-benchmarks/<project>/`:**
- plan, ledger, output của mọi agent (kể cả claim bị bác), proof, `findings.json`, `REPORT.md`, `vmd spend`, kết quả compare;
- các file test trong `.vmd/tmp/`;
- không sao chép mã nguồn của dự án, ngoài các trích dẫn ngắn.

**Báo lên upstream**
- Kiểm tra trùng lặp trên tracker của dự án.
- Soạn issue hoặc PR có failing test và bản sửa.
- **Từng báo cáo phải được người dùng duyệt trước khi gửi.**
- Ghi mọi kết quả vào bảng trong [BENCHMARKS.md](BENCHMARKS.md), gồm merged, declined, duplicate, not a bug và pending.

**Chỉ số công bố**
- Số dòng trong phạm vi.
- Số claim, confirmed, rejected.
- Tỷ lệ red test được driver quan sát.
- Số lời khai bị bác.
- Chi phí cho mỗi lỗi được xác nhận.
- Số lỗi chỉ một nhánh tìm ra.
- Tỷ lệ báo cáo được maintainer chấp nhận. Chỉ số này có thể mất vài tuần mới có, nên ghi là pending.

**Ước lượng:** 3–5 ngày làm việc, cộng thời gian chờ maintainer phản hồi. Chi phí ước lượng bằng `vmd estimate` trước khi chạy.

### W4. Chạy test trong container (`--sandbox`)

**Làm gì**
- Cấu hình mới trong `.vmd/config.json`:
  ```json
  "sandbox": {"engine": "auto|docker|podman|none", "image": null, "setup": [], "network": "none",
              "cpus": null, "memory": "4g"}
  ```
- `vmd sandbox build`:
  - dùng `.devcontainer/devcontainer.json` hoặc `Dockerfile` của dự án nếu có;
  - nếu không có, dùng một image cơ sở theo hệ sinh thái (python, node, go…) cộng với các lệnh `setup` (ví dụ `pip install -e .[test]`);
  - **chỉ bật mạng trong lúc build**;
  - tag image theo hash của lockfile và `setup` để dùng lại cache.
- `vmd exec -- <lệnh test>` chạy lệnh trong container với các tham số:
  - `--network none`, `--cap-drop ALL`, `--security-opt no-new-privileges`, `--pids-limit`;
  - giới hạn CPU và RAM;
  - chạy dưới user không phải root;
  - mount dự án chỉ đọc, chỉ `.vmd/tmp` được ghi, `/tmp` dùng tmpfs;
  - đặt biến môi trường để tắt cache của runner (`PYTHONDONTWRITEBYTECODE`, `-p no:cacheprovider`…).
- `vmd prove --sandbox` dùng đúng đường chạy đó.
- **Agent cũng đi qua sandbox:** khi bật sandbox, `vmd init` ghi `allowedTools` của verifier và fixer thành `Bash(python3 <vmd> exec *)` thay cho danh sách runner chạy thẳng trên máy. Mọi lệnh test của agent vì thế đều chạy trong container. Codex có sandbox riêng nên giữ nguyên.
- Gọi CLI `docker`/`podman` qua `subprocess`, không thêm thư viện Python.

**Nền tảng:** Linux, macOS (Docker Desktop, Colima, Podman machine), Windows qua WSL 2. Sandbox của claude-security chỉ chạy trên Linux và không dùng để chạy test khi xác minh. Đây là khoảng trống thật.

**Giới hạn ghi trong [SAFETY.md](SAFETY.md):**
- container không phải VM;
- không chống được khai thác kernel;
- fixer vẫn sửa file trong worktree trên máy;
- image được build bằng lệnh `setup` của chính dự án, nên vẫn cần tin những lệnh đó.

**Ước lượng:** 5–8 ngày. Phần lớn thời gian dành cho việc build image của các dự án thật.

### W5. Xuất SARIF (`vmd export --format sarif`)

**Làm gì**
- Ghi `.vmd/vmd.sarif` theo SARIF 2.1.0:
  - `tool.driver` có `name`, `version`, `informationUri`;
  - mỗi `category` của finder là một rule (13 rule);
  - mức độ: high → `error`, medium → `warning`, low → `note`, info → `none`;
  - `locations` lấy từ `locations`;
  - **`codeFlows` lấy từ `trace`**: các bước entry, propagation, effect chuyển thẳng thành `threadFlowLocations`;
  - `partialFingerprints: {"vmd/v1": <fingerprint của W2>}`;
  - `properties` gồm `verdict`, `proof` (`driver-observed`, `agent-reported`, `poc`, `trace`, `static`) và `second_opinion`.
- Mặc định chỉ xuất `confirmed`. Thêm `--include disputed` để xuất cả `disputed`, gắn property. Không bao giờ xuất `rejected`.
- Tài liệu hướng dẫn upload lên GitHub code scanning bằng `github/codeql-action/upload-sarif`.

**Xong khi**
- Unit test kiểm tra cấu trúc bắt buộc của SARIF. Test không tải schema, chỉ dùng thư viện chuẩn.
- Upload thử một lần lên một repo thử nghiệm không bị báo lỗi.

**Ước lượng:** 2–3 ngày.

### W6. Benchmark #2 và phát hành 0.6.0

- Benchmark #2 trên một dự án JS/TS, bật sandbox, quy trình như W3.
- Chạy lại `examples/seeded-bugs` ở chế độ `proof: driver` và cập nhật bảng trong README.
- Cập nhật CHANGELOG, README, METHOD (mục 3: bằng chứng do driver quan sát) và SAFETY (sandbox).
- **Chỉ phát hành một bản 0.6.0** khi mọi tiêu chí ở mục 3 đã đạt, không phát hành nhiều bản trong một ngày. Nếu cần cho người khác thử sớm thì dùng pre-release `0.6.0-rc.N`.

**Ước lượng:** 3–5 ngày.

## 2. Thứ tự và thời gian

| Tuần | Hạng mục | Kết quả |
|---|---|---|
| 1 | W1 + W2 | `vmd prove`, `vmd compare`, fingerprint; seeded-bugs chạy lại ở chế độ driver |
| 2 | W3 | File đăng ký trước, benchmark #1, các báo cáo upstream đã được duyệt và gửi |
| 3–4 | W4 | Sandbox container trên macOS và Linux |
| 4 | W5 | Xuất SARIF |
| 5 | W6 | Benchmark #2, phát hành 0.6.0 |

Thời gian tính theo một người làm toàn thời gian. Thời gian chờ maintainer phản hồi nằm ngoài kế hoạch, nên các kết quả upstream sẽ còn cập nhật sau khi phát hành.

## 3. Tiêu chí phát hành 0.6.0

1. `proof: driver` là mặc định. Không red test nào được tính nếu driver chưa thấy nó fail.
2. Seeded-bugs đạt 10/10, và 100% lỗi medium/high là `driver-observed` hoặc có evidence đã qua verifier2.
3. Có ít nhất 1 benchmark mã nguồn mở được công bố đầy đủ (đăng ký trước, hai nhánh, compare, mọi output) và ít nhất 3 báo cáo đã gửi upstream với sự đồng ý của người dùng. Không yêu cầu được merge mới phát hành, nhưng phải liệt kê trạng thái của từng báo cáo.
4. `vmd exec` và `vmd prove --sandbox` chạy được trên macOS và Linux. Có unit test cho phần dựng lệnh `docker run`.
5. File SARIF upload lên GitHub code scanning không bị báo lỗi.
6. Vẫn chỉ dùng thư viện chuẩn, CI xanh.

## 4. Không làm trong 0.6

- GitHub Action review PR.
- Bản hosted, dashboard, tài khoản người dùng.
- Ngôn ngữ mới, extension cho IDE.
- Các tính năng bảo mật chuyên sâu (threat model, attack surface, quét secrets), vì claude-security và các công cụ SAST đã làm tốt.

Những việc này chỉ xem lại khi đã có người dùng bên ngoài và có dữ liệu benchmark cho thấy chúng cần thiết.

## 5. Rủi ro

| Rủi ro | Giảm thiểu |
|---|---|
| Nhiều red test rơi vào `error` vì sandbox thiếu dependency | Hiển thị lý do cụ thể. Cho phép chạy lại không dùng sandbox, kết quả gắn nhãn `host`. Dùng image của devcontainer khi dự án có sẵn. |
| `failing_assertion` của model không khớp từng ký tự với output | Chuẩn hóa khoảng trắng và so khớp chuỗi con. Nếu vẫn không khớp, trạng thái là `red_unmatched`: được hiển thị riêng nhưng không tính là bằng chứng. |
| Benchmark tìm được ít lỗi, hoặc nhánh có context không hơn nhánh không có | Vẫn công bố đầy đủ. Kết quả âm tính được đăng ký trước có giá trị hơn kết quả dương tính được chọn lọc. |
| Maintainer từ chối hoặc chậm trả lời | Ghi đúng trạng thái. Chọn dự án có lịch sử nhận PR từ người ngoài. |
| Nền tảng bổ sung tính năng xác minh bằng thực thi | Bằng chứng do driver kiểm, chạy được trên mọi agent và mọi model, cộng với định dạng mở (SARIF, JSON), là phần khó bị nền tảng khóa lại. Làm nhanh và công bố sớm. |
| Chi phí benchmark vượt dự kiến | Dùng `vmd estimate`, chạy pilot 5 unit, đặt `--max-cost` cứng, route finder sang model rẻ. |

## 6. Những gì đưa cho nhà đầu tư sau 0.6

- Một đường link đến benchmark được đăng ký trước, kèm toàn bộ output, cả claim bị bác.
- Các báo cáo upstream cùng trạng thái của chúng.
- Một con số mà sản phẩm của nền tảng không đưa ra: **tỷ lệ lỗi mà driver tự quan sát thấy test fail**, và **số lời khai của model bị driver bác**.
- Định vị rõ ràng: VMD lo lỗi logic và có bằng chứng thực thi, chạy được trên mọi agent. VMD không cạnh tranh với công cụ bảo mật mà dùng song song qua SARIF.
