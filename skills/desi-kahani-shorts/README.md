# Desi Kahani Shorts: a Claude Code skill

Makes Hinglish village-story shorts (9:16, 1080x1920, up to 2 min):
story ideas → cast → voice-over script → you record it in ElevenLabs → storyboard → final MP4 timed to your voice.
Everything is drawn in code on your own PC. Free, with no API keys. The skill never generates a voice and never uploads anything.

## Install
1. Unzip so that this folder sits at:
   - Windows: `C:\Users\<you>\.claude\skills\desi-kahani-shorts\`
   - Mac/Linux: `~/.claude/skills/desi-kahani-shorts/`
   (`SKILL.md` must be directly inside `desi-kahani-shorts`.)
2. Open Claude Code in the folder where you want your videos, and type: `/desi-kahani-shorts`
3. The first time, the skill checks your PC. It installs anything missing (Node.js 22, ffmpeg, Python, Chrome), but asks you first.
   Then it runs a self-test and asks for your channel handle. On Windows you may be asked to restart Claude Code once.

You need an ElevenLabs account (any plan) to record the voice-over.

## Manual setup (optional)
```bash
bash ~/.claude/skills/desi-kahani-shorts/scripts/doctor.sh              # what's installed / missing
bash ~/.claude/skills/desi-kahani-shorts/scripts/setup.sh --install     # install missing tools + self-test
bash ~/.claude/skills/desi-kahani-shorts/scripts/setup.sh --handle @yourchannel
```
On Windows, run these in Git Bash, which is installed with Git and is what Claude Code uses.
Your files: `~/.desi-kahani/` (the Python environment and config). Delete that folder to start fresh.
