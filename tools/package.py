#!/usr/bin/env python3
"""Build the downloadable packages of VibeMaster Debug, one per platform, into dist/.

    python3 tools/package.py            # dist/*.zip and dist/SHA256SUMS.txt

The archives are reproducible: same input, same bytes (sorted entries, fixed timestamps, fixed permissions).
Standard library only; no network.
"""
from __future__ import annotations

import hashlib
import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILL = ROOT / "skills" / "vibemaster-debug"
DIST = ROOT / "dist"
NAME = "vibemaster-debug"
STAMP = (2026, 1, 1, 0, 0, 0)

INSTALL = {
    "skill": """VibeMaster Debug {version}: Agent Skill (generic)

Contents: the folder vibemaster-debug/ with SKILL.md at its top.

Claude apps (Claude.ai, Claude desktop): Settings > Capabilities > Skills > Upload skill, and choose this zip.
Any agent that reads Agent Skills: unzip and copy vibemaster-debug/ into the folder your agent reads skills from.
Requirements to run the driver: Python 3.9+ and git on the machine where the agent runs commands.
""",
    "claude-code-plugin": """VibeMaster Debug {version}: Claude Code plugin

Unzip, then in Claude Code:
  /plugin marketplace add /path/to/the/unzipped/folder
  /plugin install vibemaster-debug@vibemaster-debug
Or, without the plugin system, copy skills/vibemaster-debug/ to .claude/skills/ (one project) or
~/.claude/skills/ (all projects).
""",
    "codex": """VibeMaster Debug {version}: OpenAI Codex

One project: unzip in the project's root folder; the skill lands in .agents/skills/vibemaster-debug/.
All projects: copy .agents/skills/vibemaster-debug/ to the skills folder under your Codex home
(CODEX_HOME, default ~/.codex), as skills/vibemaster-debug/.
Then ask Codex: "sweep this repository for bugs with vibemaster-debug" (or call it with $vibemaster-debug).
""",
    "antigravity": """VibeMaster Debug {version}: Google Antigravity

One workspace: unzip in the workspace root; the skill lands in .agents/skills/vibemaster-debug/.
All workspaces: copy .agents/skills/vibemaster-debug/ to ~/.gemini/config/skills/vibemaster-debug/.
Then ask the agent: "sweep this repository for bugs with vibemaster-debug".
""",
}


def skill_files() -> list[Path]:
    return sorted(p for p in SKILL.rglob("*") if p.is_file() and "__pycache__" not in p.parts
                  and not p.name.endswith((".pyc", ".DS_Store")))


def add(z: zipfile.ZipFile, arcname: str, data: bytes, executable: bool = False) -> None:
    info = zipfile.ZipInfo(arcname, STAMP)
    info.compress_type = zipfile.ZIP_DEFLATED
    info.external_attr = (0o755 if executable else 0o644) << 16
    z.writestr(info, data)


def build(kind: str, version: str) -> Path:
    out = DIST / f"{NAME}-{kind}.zip"
    prefix = {"skill": f"{NAME}/", "claude-code-plugin": f"{NAME}/skills/{NAME}/",
              "codex": f".agents/skills/{NAME}/", "antigravity": f".agents/skills/{NAME}/"}[kind]
    entries = []
    for p in skill_files():
        rel = p.relative_to(SKILL).as_posix()
        entries.append((prefix + rel, p.read_bytes(), rel.startswith("scripts/") and p.suffix == ".py"))
    if kind == "claude-code-plugin":
        for extra in (".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", "README.md", "LICENSE",
                      "NOTICE"):
            entries.append((f"{NAME}/{extra}", (ROOT / extra).read_bytes(), False))
    else:                                       # the Apache licence asks that both travel with every copy
        for name in ("LICENSE", "NOTICE"):
            entries.append(((prefix if kind == "skill" else "") + f"{name}.vibemaster-debug.txt",
                            (ROOT / name).read_bytes(), False))
    install_name = f"{NAME}/INSTALL.txt" if kind in ("skill", "claude-code-plugin") else f"INSTALL-{NAME}.txt"
    entries.append((install_name, INSTALL[kind].format(version=version).encode(), False))
    with zipfile.ZipFile(out, "w") as z:
        for arc, data, exe in sorted(entries):
            add(z, arc, data, exe)
    return out


def main() -> None:
    version = json.loads((ROOT / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))["version"]
    vmd = (SKILL / "scripts" / "vmd.py").read_text(encoding="utf-8")
    if f'VERSION = "{version}"' not in vmd:
        sys.exit(f"version mismatch: plugin.json says {version}, vmd.py does not")
    DIST.mkdir(exist_ok=True)
    built = [build(k, version) for k in INSTALL]
    sums = "".join(f"{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.name}\n" for p in built)
    (DIST / "SHA256SUMS.txt").write_text(sums, encoding="utf-8")
    for p in built:
        print(f"{p.relative_to(ROOT)}  {p.stat().st_size} bytes")
    print(f"dist/SHA256SUMS.txt  (version {version})")


if __name__ == "__main__":
    main()
