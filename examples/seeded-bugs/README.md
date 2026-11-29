# Seeded-bug example

Ten known defects in five small files (Python and JavaScript) under `project/`, listed in `answers.json`. Eight sit inside one file. Two cross a boundary: S9 between a web page and the API it calls (the page reads a field the API does not send), S10 between two Python modules (one returns percent, the caller treats it as a fraction). Those two measure what the cross-file context and the contract units add. Use it to see what the method finds with **your** agent and **your** model before you spend tokens on your own code.

Copy only `project/`: the answer key must stay out of the agent's reach.

```bash
VMD=/path/to/vibemaster-debug/skills/vibemaster-debug/scripts/vmd.py
cp -R examples/seeded-bugs/project /tmp/vmd-demo && cd /tmp/vmd-demo
git init -q && git add . && git commit -qm demo     # optional; level full works without git
python3 $VMD init
python3 $VMD plan --level full --contracts
python3 $VMD run --role finder --agent claude       # or work through `vmd packet U001 --role finder` by hand
python3 $VMD run --role contract --agent claude
python3 $VMD coverage
python3 $VMD run --role verifier --agent claude
python3 $VMD run --role verifier2 --agent claude     # only claims proven without a test
python3 $VMD merge
python3 $VMD spend                                  # tokens and USD the agent reported
python3 $VMD score --answers /path/to/vibemaster-debug/examples/seeded-bugs/answers.json
```

`score` prints FOUND or MISSED for each seeded defect, plus the number of other confirmed findings. Read those: some may be real defects that were not seeded.

Do not fix the files in place; work on the copy.
