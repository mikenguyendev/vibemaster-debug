#!/bin/sh
# Install the VibeMaster Debug skill for one or more agents. Copies files only; no network, no package install.
#
#   ./install.sh                      # project install in the current folder for every supported agent
#   ./install.sh --user               # user-wide install for every supported agent
#   ./install.sh --agent claude       # one agent: claude | codex | antigravity | all (default all)
#   ./install.sh --project /path/to/project --agent codex
#   ./install.sh --uninstall [--user] [--agent ...]
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
SRC="$HERE/skills/vibemaster-debug"
NAME="vibemaster-debug"
SCOPE=project
AGENT=all
PROJECT=$(pwd)
ACTION=install

while [ $# -gt 0 ]; do
  case "$1" in
    --user) SCOPE=user ;;
    --agent) AGENT="$2"; shift ;;
    --project) PROJECT="$2"; shift ;;
    --uninstall) ACTION=uninstall ;;
    -h|--help) sed -n '2,9p' "$0"; exit 0 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
  shift
done

[ -f "$SRC/SKILL.md" ] || { echo "SKILL.md not found next to this script" >&2; exit 1; }

target_dirs() {
  # Folders each agent reads skills from (check your agent's documentation if a path changes).
  if [ "$SCOPE" = user ]; then
    case "$1" in
      claude) echo "$HOME/.claude/skills" ;;
      codex) echo "${CODEX_HOME:-$HOME/.codex}/skills" ;;
      antigravity) echo "$HOME/.gemini/config/skills" ;;
    esac
  else
    case "$1" in
      claude) echo "$PROJECT/.claude/skills" ;;
      codex|antigravity) echo "$PROJECT/.agents/skills" ;;
    esac
  fi
}

case "$AGENT" in
  all) AGENTS="claude codex antigravity" ;;
  claude|codex|antigravity) AGENTS="$AGENT" ;;
  *) echo "unknown agent: $AGENT (claude | codex | antigravity | all)" >&2; exit 2 ;;
esac

DONE=""
for a in $AGENTS; do
  dir=$(target_dirs "$a")
  case " $DONE " in *" $dir "*) continue ;; esac   # codex and antigravity share .agents/skills in a project
  DONE="$DONE $dir"
  if [ "$ACTION" = uninstall ]; then
    if [ -d "$dir/$NAME" ]; then rm -rf "$dir/$NAME"; echo "removed $dir/$NAME"; fi
    continue
  fi
  mkdir -p "$dir"
  rm -rf "$dir/$NAME.tmp"
  cp -R "$SRC" "$dir/$NAME.tmp"
  rm -rf "$dir/$NAME"
  mv "$dir/$NAME.tmp" "$dir/$NAME"
  if [ "$SCOPE" = project ] && [ "$dir" = "$PROJECT/.agents/skills" ]; then echo "installed $dir/$NAME (codex, antigravity)"; else echo "installed $dir/$NAME ($a)"; fi
done

if [ "$ACTION" = install ]; then
  echo
  echo "Ask your agent: \"sweep this repository for bugs with vibemaster-debug\"."
  echo "The driver is $NAME/scripts/vmd.py (Python 3.9+). Project state goes to .vmd/ (ignored by git)."
fi
