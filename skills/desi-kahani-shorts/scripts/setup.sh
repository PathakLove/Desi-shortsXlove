#!/bin/bash
# One-time setup for desi-kahani-shorts. Safe to run again (it only adds what's missing).
#   bash setup.sh             make the Python environment, save config, run the self-test
#   bash setup.sh --install   also install missing system tools (Node 22, ffmpeg, Python, Chrome) with winget/brew/apt
#   bash setup.sh --whisper   also install faster-whisper (optional: checks a recording against the script, ~300 MB)
#   bash setup.sh --handle @mychannel   save the channel handle for the follow card
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"; DK="${DESI_KAHANI_HOME:-$HOME/.desi-kahani}"
INSTALL=0; WHISPER=0; HANDLE=""
while [ $# -gt 0 ]; do case "$1" in --install) INSTALL=1 ;; --whisper) WHISPER=1 ;; --handle) HANDLE="${2:-}"; shift ;; *) echo "unknown option $1"; exit 2 ;; esac; shift; done
case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) OS=win ;; Darwin) OS=mac ;; *) OS=linux ;; esac
echo "== desi-kahani-shorts setup ($OS) =="
mkdir -p "$DK"; bash "$HERE/doctor.sh" > "$DK/doctor.txt" 2>&1; cat "$DK/doctor.txt"
MISS=$(grep '^NOT READY:' "$DK/doctor.txt" | sed 's/NOT READY: //')
SYS=$(echo "$MISS" | tr ' ' '\n' | grep -v '^venv$' | grep -v '^$' | tr '\n' ' ')
if [ -n "$SYS" ]; then
  if [ $INSTALL -eq 0 ]; then echo "STOP: system tools missing ($SYS). Ask the user, then run: bash setup.sh --install"; exit 1; fi
  for m in $SYS; do echo "-- installing $m"; case "$OS:$m" in
    win:node) winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements ;;
    win:ffmpeg) winget install -e --id Gyan.FFmpeg --accept-source-agreements --accept-package-agreements ;;
    win:python) winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements ;;
    win:browser) winget install -e --id Google.Chrome --accept-source-agreements --accept-package-agreements ;;
    mac:node) brew install node ;; mac:ffmpeg) brew install ffmpeg ;; mac:python) brew install python ;; mac:browser) brew install --cask google-chrome ;;
    linux:node) curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs ;;
    linux:ffmpeg) sudo apt-get install -y ffmpeg ;; linux:python) sudo apt-get install -y python3 python3-venv ;; linux:browser) sudo apt-get install -y chromium || sudo snap install chromium ;;
  esac; done
  if [ "$OS" = win ]; then echo "RESTART NEEDED: new programs were installed. Restart Claude Code (or open a new terminal), then run setup.sh again."; exit 4; fi
  bash "$HERE/doctor.sh" >/dev/null 2>&1 || { bash "$HERE/doctor.sh"; echo "still missing something: see above"; }
fi
# Python environment
PYS=""; for c in python3 python py; do command -v $c >/dev/null && $c -c 'import sys; assert sys.version_info >= (3, 9)' 2>/dev/null && { PYS=$c; break; }; done
[ -z "$PYS" ] && { echo "STOP: no Python 3.9+ found"; exit 1; }
mkdir -p "$DK"
VP=""; for p in "$DK/venv/bin/python" "$DK/venv/Scripts/python.exe"; do [ -x "$p" ] && VP="$p"; done
if [ -z "$VP" ]; then echo "-- creating $DK/venv"; $PYS -m venv "$DK/venv" || { echo "STOP: venv failed (linux: sudo apt-get install python3-venv)"; exit 1; }; for p in "$DK/venv/bin/python" "$DK/venv/Scripts/python.exe"; do [ -x "$p" ] && VP="$p"; done; fi
"$VP" -c 'import numpy, scipy, PIL' 2>/dev/null || { echo "-- installing numpy scipy pillow"; "$VP" -m pip install -q --upgrade pip; "$VP" -m pip install -q numpy scipy pillow || { echo "STOP: pip install failed"; exit 1; }; }
if [ $WHISPER -eq 1 ]; then "$VP" -c 'import faster_whisper' 2>/dev/null || { echo "-- installing faster-whisper"; "$VP" -m pip install -q faster-whisper; }; fi
# config
if [ -n "$HANDLE" ]; then case "$HANDLE" in @*) ;; *) HANDLE="@$HANDLE" ;; esac; printf '{ "handle": "%s" }\n' "$HANDLE" > "$DK/config.json"; echo "-- saved handle $HANDLE"; fi
[ -f "$DK/config.json" ] || printf '{ "handle": "@YourChannel" }\n' > "$DK/config.json"
# self-test
bash "$HERE/selftest.sh"
