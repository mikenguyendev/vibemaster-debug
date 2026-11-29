# Seeded-bug example

Eight known defects in two small files (Python and JavaScript) under `project/`, listed in `answers.json`. Use it to see what the method finds with **your** agent and **your** model before you spend tokens on your own code.

Copy only `project/`: the answer key must stay out of the agent's reach.

```bash
VMD=/path/to/vibemaster-debug/skills/vibemaster-debug/scripts/vmd.py
cp -R examples/seeded-bugs/project /tmp/vmd-demo && cd /tmp/vmd-demo
git init -q && git add . && git commit -qm demo     # optional; level full works without git
python3 $VMD init
python3 $VMD plan --level full
python3 $VMD run --role finder --agent claude       # or work through `vmd packet U001 --role finder` by hand
python3 $VMD coverage
python3 $VMD run --role verifier --agent claude
python3 $VMD merge
python3 $VMD score --answers /path/to/vibemaster-debug/examples/seeded-bugs/answers.json
```

`score` prints FOUND or MISSED for each seeded defect, plus the number of other confirmed findings. Read those: some may be real defects that were not seeded.

Do not fix the files in place; work on the copy.
