#!/bin/bash
# Checks everything the skill needs and prints one line per item, then READY or NOT READY with what to install.
#   bash doctor.sh          (exit 0 = ready, 1 = something missing)
DK="${DESI_KAHANI_HOME:-$HOME/.desi-kahani}"; MISSING=(); OK=1
os() { case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) echo win ;; Darwin) echo mac ;; *) echo linux ;; esac; }
OS=$(os)
say() { printf '  %-10s %s\n' "$1" "$2"; }
# Node 22+
if command -v node >/dev/null && [ "$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null)" -ge 22 ] 2>/dev/null; then say "node" "OK $(node -v)"; else say "node" "MISSING (need Node.js 22 or newer)"; MISSING+=(node); fi
# ffmpeg + ffprobe
if command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null; then say "ffmpeg" "OK $(ffmpeg -version 2>/dev/null | head -1 | cut -d' ' -f3)"; else say "ffmpeg" "MISSING"; MISSING+=(ffmpeg); fi
# browser (headless renderer)
B=""; for p in "$CHROME" "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "/Applications/Chromium.app/Contents/MacOS/Chromium" "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
  /usr/bin/google-chrome /usr/bin/google-chrome-stable /usr/bin/chromium /usr/bin/chromium-browser /snap/bin/chromium /usr/bin/microsoft-edge \
  "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" "$LOCALAPPDATA/Google/Chrome/Application/chrome.exe" \
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" "/c/Program Files/Microsoft/Edge/Application/msedge.exe"; do [ -n "$p" ] && [ -f "$p" ] && { B="$p"; break; }; done
if [ -n "$B" ]; then say "browser" "OK $(basename "$B")"; else say "browser" "MISSING (Chrome, Edge or Chromium)"; MISSING+=(browser); fi
# Python 3.9+ (system, to build the venv)
PYS=""; for c in python3 python py; do if command -v $c >/dev/null && $c -c 'import sys; assert sys.version_info >= (3, 9)' 2>/dev/null; then PYS=$c; break; fi; done
if [ -n "$PYS" ]; then say "python" "OK $($PYS -c 'import platform; print(platform.python_version())')"; else say "python" "MISSING (need Python 3.9+)"; MISSING+=(python); fi
# skill venv
VP=""; for p in "$DK/venv/bin/python" "$DK/venv/Scripts/python.exe"; do [ -x "$p" ] && VP="$p"; done
if [ -n "$VP" ] && "$VP" -c 'import numpy, scipy, PIL' 2>/dev/null; then say "venv" "OK $DK/venv"; else say "venv" "NOT SET UP (setup.sh creates it)"; MISSING+=(venv); fi
if [ -n "$VP" ] && "$VP" -c 'import faster_whisper' 2>/dev/null; then say "whisper" "OK (optional)"; else say "whisper" "not installed (optional: setup.sh --whisper)"; fi
# handle
if [ -f "$DK/config.json" ]; then say "config" "OK $(cat "$DK/config.json" | tr -d '\n ' | cut -c1-80)"; else say "config" "no channel handle saved yet"; fi
if [ ${#MISSING[@]} -eq 0 ]; then echo "READY"; exit 0; fi
echo "NOT READY: ${MISSING[*]}"
SYS=(); for m in "${MISSING[@]}"; do [ "$m" != venv ] && SYS+=("$m"); done
if [ ${#SYS[@]} -gt 0 ]; then
  echo "install with:"
  for m in "${SYS[@]}"; do case "$OS:$m" in
    win:node) echo "  winget install -e --id OpenJS.NodeJS.LTS" ;; win:ffmpeg) echo "  winget install -e --id Gyan.FFmpeg" ;;
    win:python) echo "  winget install -e --id Python.Python.3.12" ;; win:browser) echo "  winget install -e --id Google.Chrome" ;;
    mac:node) echo "  brew install node" ;; mac:ffmpeg) echo "  brew install ffmpeg" ;; mac:python) echo "  brew install python" ;; mac:browser) echo "  brew install --cask google-chrome" ;;
    linux:node) echo "  (Node 22) curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs" ;;
    linux:ffmpeg) echo "  sudo apt-get install -y ffmpeg" ;; linux:python) echo "  sudo apt-get install -y python3 python3-venv" ;; linux:browser) echo "  sudo apt-get install -y chromium || sudo snap install chromium" ;;
  esac; done
  echo "or run: bash setup.sh --install   (installs them with the commands above)"
  [ "$OS" = win ] && echo "after installing, restart Claude Code / the terminal so the new PATH is seen"
fi
[ " ${MISSING[*]} " = " venv " ] && echo "only the Python environment is missing: bash setup.sh"
exit 1
