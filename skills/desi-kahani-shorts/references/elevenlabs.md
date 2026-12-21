# Delivering the voice-over script for ElevenLabs

The skill writes the script; the user generates the voice in ElevenLabs and uploads the file. Deliver in this order:

## 1. Paste-ready block (Devanagari) - the one to paste into ElevenLabs
- One fenced block, one sentence/line per row, exactly the `text` fields of `script.json` in order.
- Devanagari gives ElevenLabs the right Hindi pronunciation; keep common English words in Devanagari spelling
  (कमेंट, फ़ॉलो, पार्ट टू, पंचायत) so the reading stays natural.
- Write numbers as words (दस रुपये, दो फ़ुट, पार्ट टू) - digits get read oddly.
- Pauses: `,` short, `।` / `.` medium, `...` a dramatic hold before a reveal. Use `...` 2-4 times per script, not more.
- Quotes for dialogue (`"मेरी बकरियाँ तो..."`) - the narrator voices them with a slight change.
- Emphasis comes from short sentences and `!`; never CAPS, SSML tags, emojis or stage directions inside the block.

## 2. Roman Hinglish version - for the user to read and check (same lines)

## 3. Line table
| # | spoken line (Roman) | on-screen caption | what the viewer sees |

## 4. Settings to suggest
- Model: **Eleven Multilingual v2** (most natural Hindi storytelling); v3 also works if the user prefers.
- Voice: a warm, slightly dramatic male Hindi storyteller (or the user's usual channel voice - keep the same voice
  across Part 1 and Part 2 and the whole series).
- Stability ~40-50 %, Similarity ~75 %, Style ~15-30 %, Speaker boost on, speed 1.0-1.1.
- Generate the whole script in one go (consistent tone), download MP3 44.1 kHz.
- If a line comes out wrong, regenerate just that part and join in any editor, or send me the parts in order.

## 5. What to tell the user
"Record exactly these lines. If you change a word, fine; if you change a whole sentence, tell me (or I'll detect it).
Upload the MP3 here and I'll build the final video to it."

## When the file arrives
- Duration check: if it's more than ~15 % longer than planned and over 120 s, say so and offer to trim a line.
- Alignment uses silence gaps + the script text (`tools/align_dp.py`). ElevenLabs pauses at punctuation, which is
  what the aligner keys on. Start times of each line are exact; words inside a line are within ~0.2 s.
- Don't add music that fights the voice: `script.json` "music": "tension" (mystery/injustice), "bed" (light/funny),
  "none", or a royalty-free file path the user gives.
