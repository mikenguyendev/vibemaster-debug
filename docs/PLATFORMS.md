# Platforms

The skill is a standard Agent Skill: a folder with `SKILL.md` (YAML front matter with `name` and `description`), reference files and a script. Agents read the name and description first and load the rest only when a task matches.

## Where each agent reads skills

| Agent | Project folder | User folder | Notes |
|---|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` | Also installable as a plugin from this repository (`.claude-plugin/`). |
| OpenAI Codex | `.agents/skills/` | the skills folder under your Codex home (`$CODEX_HOME`, default `~/.codex`) | An optional `agents/openai.yaml` can add UI metadata; not needed. |
| Google Antigravity | `.agents/skills/` (older versions: `.agent/skills/`) | `~/.gemini/config/skills/` | |
| Others that read Agent Skills | see the agent's documentation | | Copy `skills/vibemaster-debug/` there. |

Paths change as these products evolve. Check your agent's documentation if a skill does not show up, and adjust `install.sh`.

## Running packets in parallel (optional)

`vmd run` starts one headless agent process per unit, each in a fresh context, with the command you put in `.vmd/agents.json`. `vmd init` writes examples:

```json
{
  "claude": {"cmd": ["claude", "-p", "--permission-mode", "acceptEdits"], "stdin": true},
  "codex":  {"cmd": ["codex", "exec", "--sandbox", "workspace-write", "{prompt}"]},
  "gemini": {"cmd": ["gemini", "-p", "{prompt}"]}
}
```

Placeholders: `{packet}` (the packet file), `{prompt}` (the packet text), `{root}` (the project). `"stdin": true` sends the packet text on standard input. **Check every flag against your CLI's `--help`.** Flags differ between versions, and the permissions you grant decide what the agent may do on your machine. Give a finder or verifier the least it needs: read the project, write `.vmd/`, run tests.

Without a headless CLI, nothing is lost but speed: the agent works through the packets one by one in its own session, and uses subagents for the blind verification if the host offers them.

## Model routing per role

`.vmd/agents.json` has a `roles` map. `vmd run --agent auto` (the default) takes the entry named for the role:

```json
"roles": {"finder": "claude-fast", "contract": "claude", "verifier": "claude-strong", "verifier2": "claude",
          "crossreview": "claude", "fixer": "claude-strong", "reviewer": "claude", "mapper": "claude-fast"}
```

The read-only `mapper` role (project map, on request) defaults to `claude-fast`: it summarises files and finds nothing, so a cheap model is enough.

Precision matters most where a claim becomes a verdict or a code change, so keep verifier, verifier2 and fixer on a strong model. Move the finder to a cheaper one only after you have measured its recall on `examples/seeded-bugs`. Using a different model or vendor for verification also reduces agreement bias.

The Claude examples pass `--allowedTools` with the usual test runners, git read commands and scripts under `.vmd/tmp/`, so a headless run can execute the red tests it writes. Add your project's own test command if it is different. Allowing `.vmd/tmp/` scripts lets the agent run code it wrote; keep that inside a sandbox or a throwaway copy of the project.
