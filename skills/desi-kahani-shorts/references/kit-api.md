# Kit API (`src/core/desi.js`) and shot rules

Canvas 1080x1920, horizon `E.HZ = 1060`. `import * as E from './core/desi.js'`; timing from `./core/timing.js`:
`L(i)` line start, `Le(i)` line end, `Wd('शब्द', i)` start of the first word in line i beginning with that text
(Devanagari, matches the recorded `text`; throws if missing, so a rewritten line can't silently drift).
`seg(t, a, b)` 0→1 ramp, `eo/eio/eob` easings, `rnd(i)` stable random (from lib.js).

## Shots (`src/shots.js`)
`shot(at, (lt, d, t) => {...}, { note, board, cam, zoom, punch, over })`: `lt` = time in shot, `d` = shot length,
`t` = film time (pass `t` to everything that moves). `over` draws UNzoomed overlays (X-lists, follow card).
`board` = where in the shot the storyboard frame is taken (0..1). `cue(t, type, gain)` sound effects: whoosh
(auto on every cut), pop (labels), zip (rewind), sparkle (coin/idea), thud/slam (reveal), boing (comic), gulp, plop.
Order inside a shot: scene → props/animals behind → characters back to front → weather (rain, nightTint, vignette) →
stickers/tags/marks.

## Scenes (each paints the whole frame) - mode 'day' | 'morning' | 'dusk' | 'night' | 'rain' | 'storm'
- `E.khet(t, mode, { crop: 'green'|'wheat'|'cane'|'chana'|'bare'|'eaten', med: x, split: x, splitC, eatenFrom: x, skipX })`
  field in perspective; `med` = ridge line at bottom-x, `split` = neighbour's field colour right of x.
- `E.gali(t, mode, { house, hut, houseX, hutX, pipe })` lane with kutcha hut (left) and pakka house (right).
- `E.aangan(t, mode, { charpai, charpaiX, tulsi, tulsiX, chulha: x })` courtyard.
- `E.chaupal(t, mode, { banner: 'PANCHAYAT', chabutra })` banyan + platform.
- `E.dukaan(t, mode, { sign: 'KIRANA' })` shop front. `E.nadi(t, mode, { boat: x })` river bank.
- `E.kamra(t, mode, { charpai, lamp })` room interior.
- pieces: `E.sky`, `E.tree(x, y, s, mode, 'round'|'mango'|'palm')`, `E.hut(x, y, s, mode)`, `E.house(x, y, s, mode, { pipe, wall, trim })`,
  `E.charpai`, `E.tulsi`, `E.chulha(x, y, t)`, `E.khoonta(x, y, s)`, `E.fence(x0, x1, y, s)`, `E.puddle(x, y, w)`,
  `E.footprints(x0, y0, x1, y1, n, colour)`, `E.cloud`, `E.glow(x, y, r, colour, a)`.
- layers: `E.rain(t, amt)`, `E.nightTint(a)`, `E.vignette(a)`.
Missing a place (school, temple, station, mela)? Add a scene function in the same manner (sky + hills + 2-3 depth
layers + ground) to desi.js, test with `frames`, and mention it.

## Characters & animals
`E.person({...cast, x, y, h, t, mood, armL, armR, prop, talk, look, blink, walk, dir})` - see characters.md.
`E.crowd(x0, x1, y, n, t, seed, h)` background villagers. `E.goat(x, y, s, { t, dir, eat, walk, color, spot, mouthC, rope:[x,y] })`
(`mouthC: '#F2C230'` = haldi-yellow mouth), `E.cow(x, y, s, { t, dir, eat, color, spot })` (default buffalo),
`E.dog(x, y, s, { t, dir, color })`. `E.drawProp(name, x, y, side, o, t)` for a free-standing prop.

Sizing that works: two-shot `h 640-690, x 270/800, y 1560-1760`; single full body `h 720-780, y 1700-1840`;
close-up `h 1200-1260, y 2080-2120` (feet off-frame, face around y 900-1000); background elder on a chabutra
`h 430, y 1230`; kids ≈ 0.62 of adult h. Keep faces below y ≈ 560 so the caption (y 160-330) never covers them.

## Overlays (the format's grammar)
`E.caption(text, p, { kicker, size, y })` (drawn automatically from script.json `cap`/`kicker`),
`E.nameTag(name, role, x, y, colour, p)`, `E.tag(text, x, y, colour, size, p, { fill, text, arrow, maxW })`,
`E.sticker(text, x, y, colour, p, [ax, ay])` (filled label + dashed arrow), `E.rewind(p, t)`,
`E.xList(items, shown, y, { ok })`, `E.coinBadge('₹10', x, y, p, t)`, `E.options(list, p, y, t)`,
`E.question(x, y, p, t)`, `E.yesNo(p, y, t)`, `E.followCard(handle, sub, p, y)`, `E.arrow(x0, y0, x1, y1, p, colour)`,
`E.mark('!'|'?'|'idea'|'sweat'|'anger'|'zz', x, y, p, t)`, `E.splitLabels(a, b, y)`, `E.watermark(handle)`.
Colours: `E.UI.yellow/red/green/blue/orange`.

## Direction rules
- One shot per line (3-6 s); split a long line on a word with a second `shot(Wd(...))`.
- Hook shot shows the damage; the villain's method is SHOWN (night, lantern, sneaking); the denial is a close-up of
  the villain talking; "Mushkil ye hai" = hero alone + X-list; challenge = ₹ coin + thinking pose; CTA = guess pills +
  follow card. Part 2: the trick being built with labels/arrows, the backfire big and long, the villain's shock
  close-up, then HAAN/NA.
- Something always moves: talking mouth, blink, wave, walking goats, swaying crop, drifting clouds, rain.
- Labels pop on the word that names them (`seg(t, Wd('word', i), Wd('word', i) + 0.3)`) with a `pop` cue.
