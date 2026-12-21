# Characters: designing a fresh cast per story, and changing them on request

Every cast member is a JSON object in `script.json` → `"cast"`. Shots never hard-code looks: they call
`C('RAMU', { pose/mood... })`, so changing a character = editing its JSON entry and re-rendering. Always re-render the
cast sheet after a change and show it.

## Fields (all optional; defaults come from gender + age)
| field | values |
|---|---|
| name, role | chip text: "RAMU" + "KISAN" → `RAMU • KISAN` (role "" = name only) |
| tag | chip colour: g green (hero), y yellow (villain), b blue, o orange (elder/authority), r red, w white |
| gender | `m`, `f` |
| age | `kid`, `young`, `adult`, `old` (old = white hair/beard/brows, wrinkles) |
| build | `thin`, `avg`, `fat` (fat = belly, wider) |
| skin | hex, or PAL.skins: fair `#F1C9A5`, wheat `#E2A97E`, tan `#C98A5E`, brown `#A86E47`, dark `#7E4E32` (sample uses `#D59A6E`, `#B97B52`) |
| hair | `short`, `side`, `messy`, `bald`, `bun`, `braid`, `long`, `none`; `hairC` colour |
| head | `none`, `topi` (Gandhi cap), `cap` (skull cap), `pagdi` (round turban), `safa` (Rajasthani turban with tail), `gamcha` (head cloth, striped), `dupatta`, `pallu` (sari end over the head); `headC`, `headC2` (dots on pagdi/safa) |
| mustache | `none`, `thin`, `bushy`, `handlebar` |
| beard | `none`, `stubble`, `short`, `long`; `beardC` |
| glasses, tilak, bindi, sindoor, earrings | true / colour |
| top | `kurta`, `shirt`, `blouse` (with saree), `kameez`; `topC`; `pattern` `plain`/`check`/`stripe`/`dots` + `patC`; `sleeves` `long`/`half` |
| vest | colour (Nehru jacket / bandi) or false |
| scarf | colour (gamcha or dupatta over one shoulder) + `scarfPat: 'check'` |
| bottom | `pyjama`, `dhoti`, `pant`, `lungi`, `saree`, `salwar`, `shorts`; `bottomC`; `border` (saree/dhoti/kurta hem border) ; `palluC` |
| bangles | colour (women) |
| shoes | colour |
| prop / propL | `phavda`, `lathi`, `stick`, `lantern`, `bag`, `potli`, `coin`, `note`, `phone`, `paper`, `pot`, `rope`, `sickle` (default prop for that person) |
| sheetMood | mood on the cast sheet |

Per-shot acting (passed in shots, not stored): `mood` calm/happy/grin/sad/angry/smirk/sly/shock/worried/think/cry,
`talk` (mouth moves - only while their line plays), `armL`/`armR`/`arms` down/hip/wave/raise/point/chin/fold/shrug/hold/
cross/scratch/reach/talk/palm, `look [dx,dy]`, `blink: E.blinkAt(t, seed)`, `walk: true`, `dir: -1` (face left),
`headTilt`, `h` (height px), `x`, `y` (feet).

## Casting recipes (vary them; every story gets its own faces and colours)
- **Seedha-saada hero (kisan / mazdoor)**: white or pastel kurta, dhoti or pyjama, gamcha on head or shoulder, thin
  mustache, warm skin, mood happy→worried→grin. Tag `g`.
- **Chalaak padosi / villain**: strong colours (maroon, black vest, orange safa with dots), handlebar or bushy
  mustache, often `fat`, moods smirk/sly; at the reveal shock. Tag `y`.
- **Dabang / bahubali**: black or red kurta, gold chain is the yellow `border`, pagdi, bushy mustache, `build: fat`, lathi.
- **Seth / sahukar / dukaandaar**: cream kurta + brown vest, cap or topi, glasses, tilak, `fat`, prop `paper`/`bag`.
- **Sarpanch / elder**: all white, pagdi, glasses, white beard, lathi, tag `o`. A woman sarpanch: white saree + pallu.
- **Patni / maa**: saree with a border colour, pallu or bun, bindi, bangles; sharp and practical - often the one with
  the idea.
- **Beta / beti**: `age: kid`, bright shirt/kameez with a pattern, messy hair or braid.
- **Munshi / patwari / police**: shirt + pant, khaki for police, cap, moustache, prop paper.
Two leads must never share colours; hero cool/light, villain warm/dark. Muslim, Hindu, Sikh, Adivasi characters
appear naturally as ordinary villagers (cap + kurta, pagdi, etc.) - never as a joke or a villain stereotype.

## Handling "change this character"
Accept plain language ("Kallu ko patla karo, gandhi topi do, hara kurta" / "make the wife wear yellow salwar" /
"Ramu ko budha bana do"). Map it to fields, edit the JSON entry, re-render the cast sheet, show before/after
(`ffmpeg -i old.jpg -i new.jpg -filter_complex hstack`). Renaming a character also updates the script lines and
captions that use the name - re-check the VO script and tell the user if the recording must change.
