#!/bin/bash
# Renders the bundled example for 2 seconds in a temp folder. Prints SELFTEST OK or what failed.
SK="$(cd "$(dirname "$0")/.." && pwd)"; T="$(mktemp -d 2>/dev/null || echo /tmp/dk-selftest-$$)"; mkdir -p "$T"
fail() { echo "SELFTEST FAILED: $1"; rm -rf "$T"; exit 1; }
cp -R "$SK/template" "$T/p" && cd "$T/p" || fail "copy"
bash "$SK/scripts/py" tools/estimate.py . >/dev/null || fail "estimate.py (python env)"
QS="&cast=1" node tools/capture.mjs frames review/cast 0 >/dev/null 2>&1 || fail "cast sheet (browser / node)"
node tools/capture.mjs check 2>&1 | tail -1 | grep -q "CHECK OK" || fail "shot check"
node tools/capture.mjs cues >/dev/null && bash "$SK/scripts/py" tools/mix.py . >/dev/null || fail "sound mix (numpy/scipy)"
node tools/capture.mjs video renders/t.mp4 0 2 --draft >/dev/null 2>&1 && [ -s renders/t.mp4 ] || fail "video render (ffmpeg)"
node tools/capture.mjs board >/dev/null 2>&1 && bash "$SK/scripts/py" tools/storyboard.py . >/dev/null || fail "storyboard (pillow)"
cd / && rm -rf "$T"; echo "SELFTEST OK"
