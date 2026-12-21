#!/bin/bash
# New Desi Kahani project from the tested template:  bash new_project.sh <short-name> [--dir <parent>]
# Default parent: ./projects (the user's working folder). Prints the project path.
set -eu
SK="$(cd "$(dirname "$0")/.." && pwd)"; NAME="${1:?usage: new_project.sh <short-name> [--dir <parent>]}"; shift
PARENT="$(pwd)/projects"; [ "${1:-}" = "--dir" ] && PARENT="${2:?}"
DST="$PARENT/$NAME"; [ -e "$DST" ] && { echo "$DST already exists: pick another name" >&2; exit 2; }
mkdir -p "$PARENT"; cp -R "$SK/template" "$DST"; mkdir -p "$DST/renders" "$DST/review" "$DST/audio" "$DST/data"
rm -f "$DST"/data/*.json "$DST"/data/*.wav "$DST"/audio/*
CFG="${DESI_KAHANI_HOME:-$HOME/.desi-kahani}/config.json"   # saved channel handle -> follow card
if [ -f "$CFG" ]; then H=$(sed -n 's/.*"handle"[^"]*"\([^"]*\)".*/\1/p' "$CFG" | head -1); [ -n "$H" ] && sed -i.bak "s|\"handle\": \"[^\"]*\"|\"handle\": \"$H\"|" "$DST/script.json" && rm -f "$DST/script.json.bak"; fi
echo "$DST"
echo "Template = the tested Haldi wali chaal example. Rewrite script.json (cast + lines) and src/shots.js for the new story."
