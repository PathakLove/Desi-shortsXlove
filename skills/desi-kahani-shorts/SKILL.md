---
name: desi-kahani-shorts
description: Make Hinglish "gaon ki chaturai" story shorts (9:16 mobile, 1080x1920, 30 s to 2 min max) in a flat-vector Indian village style - a seedha-saada hero, a chalaak villain, a clever ₹10 trick, a two-part puzzle ("sahi jawab Part 2 mein") or a one-part twist - fully in code. Suggests engaging story ideas, designs a fresh cast for each story (kisan, padosi, sarpanch, seth, patni, bachche, dabang, munshi... all customisable: clothes, colours, pagdi/topi/ghoonghat, mustache, beard, age, body), writes the voice-over script for the user to record in ElevenLabs (the skill never makes the voice), shows a cast sheet and an image storyboard, then builds the final MP4 timed to the uploaded voice-over with coloured top captions, name tags, REWIND, X-lists, ₹ coin, guess pills and a follow card. Use when the user says /desi-kahani-shorts, asks for story ideas or a script "like these" village puzzle videos, wants Part 1 / Part 2 of a chalaak-padosi style story, uploads an ElevenLabs voice-over for one of these stories, or asks to change a character in one. On first use it checks the PC, installs what is missing (with the user's yes), self-tests and guides the user.
---

# Desi Kahani Shorts

Story shorts in the popular "gaon ki chaturai" style: a Hinglish narrator tells a village
cleverness story over flat-vector characters, with big uppercase captions at the top. The skill writes; the user
voices it in ElevenLabs; the skill then cuts the video to that voice. Everything is drawn in code (2D canvas in
headless Chrome → ffmpeg). No AI images or video, no paid APIs, no voice generation.

`SK` = this skill's folder (`~/.claude/skills/desi-kahani-shorts`). Projects live in the user's working folder:
`<cwd>/projects/<short-name>/`. Show finished things from `<cwd>/samples` or the project.
Samples of the look (show them when the user asks what it looks like): `SK/samples/cast-sheet.jpg`,
`SK/samples/cast-changed.jpg`, `SK/samples/storyboard-1.jpg`, `SK/samples/storyboard-2.jpg`.

Read before writing: `references/story-format.md` (the formula, beat templates, word budgets),
`references/characters.md` (cast design + every look option), `references/elevenlabs.md` (how the VO script is
delivered), `references/kit-api.md` (drawing API, scenes, overlays, timing helpers) when building shots.

## 0. First run: setup and a guide for the user (always check before stage 1)
Everything runs on the user's own PC: Node 22+, ffmpeg, Chrome/Edge (headless renderer), Python 3.9+, and this
skill's own Python environment `~/.desi-kahani/venv` (numpy, scipy, pillow). The saved channel handle is in
`~/.desi-kahani/config.json`.
1. Run `bash "$SK/scripts/doctor.sh"`. On `READY`, skip to stage 1 and say nothing about setup.
2. Otherwise tell the user in plain words (Hinglish if they write Hinglish) what is missing and what will be installed.
   - **Only `venv` missing:** run `bash "$SK/scripts/setup.sh"` (no question needed; it downloads about 60 MB).
   - **System tools missing:** show the install commands doctor printed and ask once:
     "Main ye install kar doon?" On yes, run `bash "$SK/scripts/setup.sh" --install`.
     - Exit 4 means Windows needs a restart. Tell the user: "Claude Code band karke dobara kholo, phir likho: setup continue". After the restart, run setup.sh again.
     - If winget, brew or apt is not available, or the install fails, give the user the download pages: nodejs.org (LTS), ffmpeg.org (Windows: gyan.dev "full" build, added to PATH), python.org (tick "Add to PATH"), google.com/chrome.
3. setup.sh ends with a self-test: it renders the bundled example for 2 seconds. It must print `SELFTEST OK`.
   If it fails, the message names the failing step; fix that step and rerun.
4. Ask for the channel handle once and save it with `bash "$SK/scripts/setup.sh" --handle @name`. Every new project
   then gets it on the follow card. Optional: `setup.sh --whisper` (about 300 MB) lets the skill check that a
   recording matches the script.
5. Welcome the user in 4-5 lines:
   - what the skill makes;
   - how it works: ideas → cast → script → they record in ElevenLabs → storyboard → video;
   - what they need: an ElevenLabs account (any plan);
   - that nothing is ever uploaded;
   - what to say next: "6 story ideas do".
   Show `SK/samples/storyboard-1.jpg` so they see the look.

`PY` below = `bash "$SK/scripts/py"`: the skill's own Python, with UTF-8 already set for Devanagari. If any command
fails because something is missing, run doctor.sh again rather than guessing.

## 1. The stages (stop and wait for the user at every ⏸)
1. **Story ideas ⏸** - ask nothing first unless the user gave a theme. Offer **6 fresh story ideas** as a numbered list,
   each: a scroll-stopping title, the one-line hook (the first spoken line), the setup in 1-2 lines, the format
   (`2-part puzzle` / `1-part twist` / `Part 2 of an existing story`), the cast (3-5 roles), and the suggested length.
   Mix settings (khet, bazaar, panchayat, school, mela, nadi, shaadi, rail station...) and villains (padosi, seth,
   sahukar, dabang, munshi, chor, nakli baba, lalchi rishtedar). Every idea needs a **real, legal, physically sensible
   cheap trick** (₹0-₹50, common village items) and a villain-backfires payoff. Never reuse the reference stories
   (med khiskana, meetha/teekha batwara, pipe ka paani) or the sample (haldi wali chaal) unless asked. Check
   `references/story-format.md` → "idea bank" for seeds and the quality bar.
   Then ask: **which story, which format, how long** (offer 45 s / 60 s / 75 s / 90 s / 2 min; default 60-75 s;
   never above 120 s), and the channel handle if none is saved yet (`setup.sh --handle @name`; new projects pick it up into `script.json` "handle").
2. **Cast ⏸** - design the cast for *this* story (never a fixed set of faces): role, name, look (see
   `references/characters.md`: villains get bolder colours, a safa/handlebar mustache or a sly smirk; heroes plain and
   warm; elders white with glasses/lathi; women in sarees or salwar with pallu; kids small and bright). Write it into
   `script.json` "cast", render the cast sheet (`QS="&cast=1" node tools/capture.mjs frames review/cast 0`), show it,
   and ask: "Kisi character ko badalna hai?" Apply any change (name, gender, age, clothes, colours, headwear, hair,
   mustache, beard, body, glasses, props), re-render, repeat until the user is happy.
3. **Voice-over script ⏸** - write the script to the chosen length (word budget in story-format.md) and deliver it the
   way `references/elevenlabs.md` says: a clean **Devanagari block to paste into ElevenLabs** (primary), the same in
   **Roman Hinglish** for reading, the per-line table (line, caption text, on-screen beat), and the ElevenLabs settings.
   Put the lines into `script.json` ("text" = the exact Devanagari the user will record, "roman", "cap", "kicker").
   Tell the user: record it exactly as written (small word changes are fine; tell me if you changed a sentence).
4. **Storyboard ⏸** - build the shots (`src/shots.js`), estimate timing (`PY tools/estimate.py .`), run
   `node tools/capture.mjs check` (must say CHECK OK), then `node tools/capture.mjs board` +
   `PY tools/storyboard.py .` and show every storyboard image. Ask for changes; apply; re-show.
5. **Voice upload → final video** - when the user gives the ElevenLabs file (mp3/wav, any path):
   copy it to `audio/vo.mp3` (convert with ffmpeg if needed), then
   `PY tools/align_dp.py . audio/vo.mp3 -30 0.07` → check the printed segments: every long pause should
   fall on punctuation and every line's text should sit on its own time span; if not, retry `-35 0.12` or `-40 0.2`.
   If the user changed sentences while recording, transcribe with faster-whisper via PY (`language="hi"`; install it with `setup.sh --whisper`), update the
   "text" of those lines to what was actually said, and align again. Then:
   `node tools/capture.mjs check` → `node tools/capture.mjs cues` → `PY tools/mix.py .` →
   QA (section 3) → `node tools/capture.mjs video renders/<name>.mp4` (≈1.3x real time).
6. **Deliver** - the MP4 path, a cover frame (`frames renders/cover "<t>"` on the best shot), and a post pack:
   3 title options, a 2-3 line caption with a comment question, 5-8 hashtags (#kahani #hindikahani #moralstory
   #shorts + story-specific), and for 2-part stories the pinned comment teasing Part 2. Offer one round of changes.

## 2. Project commands
```bash
PY="bash $SK/scripts/py"                               # the skill's Python
bash "$SK/scripts/doctor.sh"                         # READY? (setup.sh fixes what is missing)
bash "$SK/scripts/new_project.sh" <short-name>        # copies the template to ./projects/<short-name>
cd projects/<short-name>
PY tools/estimate.py .                               # timing before the voice exists (storyboard, drafts)
QS="&cast=1" node tools/capture.mjs frames review/cast 0   # cast sheet → review/cast/t0.00.jpg
node tools/capture.mjs check                          # boots, lists shots + captions, draws every 0.25 s
node tools/capture.mjs board && PY tools/storyboard.py .   # storyboard images in review/
node tools/capture.mjs sheet review/all.jpg 0.5 10   # contact sheet for QA
node tools/capture.mjs frames review/f "3.2,10.5"    # full-size frames
node tools/capture.mjs preview                        # open in a browser (needs data/mix.wav for sound)
```
The template's `script.json` + `src/shots.js` are a complete, tested example (Haldi wali chaal, Part 1). Replace both
for a new story; keep the structure (cast in JSON, one `shot()` per line, `Wd('शब्द', line)` for word-exact moments).

## 3. QA before rendering (look at frames, never ship unseen)
`sheet` every 0.5 s, then full frames of every shot. Check: caption never covers a face (move characters down or use
`capSize`), each caption has 1-2 coloured words, kicker labels short, names/tags readable, nobody cut at the
frame edge unless it's a deliberate close-up, the right character talks (`talk: true` only while their line plays),
moods match the line (villain smirks while lying, hero worried at the problem, everyone shocked at the reveal),
reveals land on their word, night scenes have a light source, the follow card shows the user's real handle,
duration ≤ 120 s. Fix → re-check → tell the user what you fixed.

## 4. Never
- Generate the voice (the user records in ElevenLabs) or use AI image/video generators.
- Copy the reference creator's handle, watermark, logo, exact stories or frames; this is our own drawing of the genre.
- Write tricks that are dangerous, illegal, cruel to animals or people, or that teach real fraud; the clever fix must be
  harmless and the villain's punishment comes from his own trick backfiring or from the panchayat.
- Caricature any religion, caste or community; mix communities naturally and respectfully.
- Exceed 2 minutes, or render landscape.
- Upload or post anywhere.
- Install system software without the user's yes (the venv inside ~/.desi-kahani is fine).
