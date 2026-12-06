#!/usr/bin/env bash
# Links Design Brain into this repo at ./design-brain (ignored by git).
# Clones it first if it is not on this machine yet.
#
# Usage: scripts/link-design-brain.sh [path-to-design-brain]
# Default path: $DESIGN_BRAIN if set, else ~/repos/design-brain
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
target="${1:-${DESIGN_BRAIN:-$HOME/repos/design-brain}}"
link="$repo_root/design-brain"

if [ ! -d "$target" ]; then
  echo "Design Brain not found at $target. Cloning it there..."
  git clone git@github.com:TBOHell/design-brain.git "$target"
fi

if [ ! -f "$target/AGENTS.md" ] && [ ! -f "$target/CLAUDE.md" ]; then
  echo "No AGENTS.md or CLAUDE.md in $target, so it is not a Design Brain checkout. Stopping." >&2
  exit 1
fi

if [ -L "$link" ]; then
  rm "$link"
elif [ -e "$link" ]; then
  echo "$link exists and is not a link. Leaving it alone; move it and run again." >&2
  exit 1
fi

target="$(cd "$target" && pwd)"
ln -s "$target" "$link"
echo "Linked design-brain -> $target"
