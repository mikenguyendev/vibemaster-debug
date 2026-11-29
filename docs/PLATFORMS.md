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

## Different models for finding and verifying

Add a second entry (for example `"verifier-model": {...}`) and run `vmd run --role verifier --agent verifier-model`. Using a different model for verification reduces agreement bias.
