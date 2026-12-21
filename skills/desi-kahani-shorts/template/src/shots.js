// Shot list for "Haldi wali chaal - Part 1". One shot per script line (lines can be split on a word with Wd()).
// The cast lives in script.json "cast" so a character is changed there, not here: C('RAMU', { pose... }).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as E from './core/desi.js';
const { UI } = E;
const TAGC = { g: UI.green, y: UI.yellow, r: UI.red, b: UI.blue, o: UI.orange, w: '#FFFFFF' };
let CAST = {};
/** a cast member with this shot's acting on top: C('RAMU', { x, y, h, mood, armR, talk }) */
const C = (k, o = {}) => ({ ...CAST[k], ...o });
const nameTag = (k, x, y, p) => E.nameTag(CAST[k].name, CAST[k].role, x, y, TAGC[CAST[k].tag] || UI.green, p);

export function buildShots(script) {
  CAST = script.cast; const shots = [], cues = [];
  const shot = (at, draw, o = {}) => { shots.push({ at, draw, id: `s${shots.length}`, ...o }); cues.push({ t: at, type: 'whoosh', gain: 0.5 }); };
  const cue = (t, type, gain = 1) => cues.push({ t, type, gain });
  const B = E.blinkAt;

  // 0 hook: Ramu in his eaten field
  shot(0, (lt, d, t) => {
    E.khet(t, 'morning', { crop: 'eaten' });
    E.footprints(300, 1500, 700, 1800, 7);
    E.person(C('RAMU', { x: 540, y: 1700, h: 780, t, mood: 'sad', armR: 'scratch', armL: 'hip', blink: B(t, 1), look: [0, 0.6] }));
    E.sticker('FASAL CHAT!', 800, 1260, UI.red, seg(lt, 0.6, 0.9));
  }, { note: 'Ramu in his chewed field', board: 0.6 });
  cue(1.0, 'pop');
  // 1 no trace
  shot(L(1), (lt, d, t) => {
    E.khet(t, 'morning', { crop: 'eaten' });
    E.person(C('RAMU', { x: 540, y: 2080, h: 1250, t, mood: 'shock', armL: 'shrug', armR: 'shrug', look: [0, 0.8], blink: B(t, 1) }));
    E.mark('?', 260, 760, seg(lt, 0.3, 0.6), t); E.mark('?', 830, 700, seg(lt, 0.5, 0.8), t);
  }, { note: 'Ramu close: no trace', cam: [540, 900] });
  cue(L(1) + 0.4, 'pop');
  // 2 what kind of thief? night, Ramu searching with lantern
  shot(L(2), (lt, d, t) => {
    E.khet(t, 'night', { crop: 'green' });
    E.person(C('RAMU', { x: 420 + lt * 30, y: 1700, h: 720, t, mood: 'worried', prop: 'lantern', armR: 'reach', look: [1, 0], blink: B(t, 1) }));
    for (let i = 0; i < 3; i++) { const x = 780 + i * 70; E.glow(x, 1390 + (i % 2) * 20, 30, '#C8FF7A', 0.8); }
    E.vignette(0.5);
  }, { note: 'night: Ramu searching, eyes glow in the crop', board: 0.5 });
  // 3 rewind
  shot(L(3), (lt, d, t) => {
    E.khet(t, 'morning', { crop: 'eaten' });
    E.person(C('RAMU', { x: 540, y: 1700, h: 780, t: t - lt * 3, mood: 'sad', armR: 'scratch', armL: 'hip' }));
    E.rewind(seg(lt, 0, d), t);
  }, { note: 'REWIND', punch: 0, zoom: -0.04, board: 0.5 });
  cue(L(3), 'zip');
  // 4 intro: Ramu & Kallu
  shot(L(4), (lt, d, t) => {
    E.khet(t, 'day', { crop: 'chana', med: 540, split: 540, splitC: '#B9C25A' });
    E.person(C('RAMU', { x: 270, y: 1640, h: 680, t, mood: 'happy', armR: 'wave', blink: B(t, 1) }));
    E.person(C('KALLU', { x: 800, y: 1640, h: 690, t, mood: 'sly', armL: 'hip', armR: 'hip', dir: -1, blink: B(t, 2) }));
    nameTag('RAMU', 270, 1730, seg(lt, 0.2, 0.5)); nameTag('KALLU', 800, 1730, seg(t, Wd('चालाक', 4), Wd('चालाक', 4) + 0.3));
  }, { note: 'intro two-shot with name tags', board: 0.8 });
  cue(L(4) + 0.25, 'pop'); cue(Wd('चालाक', 4) + 0.05, 'pop');
  // 5 goats vs field
  shot(L(5), (lt, d, t) => {
    E.khet(t, 'day', { crop: 'chana', med: 540, split: 540, splitC: '#C9B27A', skipX: 9999 });
    for (let i = 0; i < 4; i++) { E.khoonta(110 + i * 110, 1400 + (i % 2) * 120, 1); E.goat(160 + i * 110, 1480 + (i % 2) * 120, 0.85, { t: t + i, color: i % 3 ? '#F3EFE6' : '#3A3330', spot: i === 1 ? '#8A6A4A' : null, dir: 1, eat: i === 2, rope: [110 + i * 110, 1340 + (i % 2) * 120] }); }
    E.person(C('KALLU', { x: 260, y: 1880, h: 600, t, mood: 'smirk', armL: 'hip', armR: 'hip', blink: B(t, 2) }));
    E.tag('KALLU KI BAKRIYAAN', 270, 1180, UI.yellow, 30, seg(lt, 0.2, 0.5));
    E.tag('RAMU KA CHANA', 810, 1180, UI.green, 30, seg(t, Wd('रामू', 5), Wd('रामू', 5) + 0.3));
  }, { note: 'goats on the left, Ramu\'s chana on the right', board: 0.85 });
  cue(Wd('रामू', 5), 'pop');
  // 6 night: Kallu unties the goats
  shot(L(6), (lt, d, t) => {
    E.khet(t, 'night', { crop: 'chana', med: 540, split: 540, splitC: '#9A9A5A' });
    for (let i = 0; i < 3; i++) { E.khoonta(150 + i * 130, 1450, 1); E.goat(220 + i * 130 + lt * 40 * (i + 1), 1540, 0.72, { t: t + i, walk: true, color: i % 2 ? '#3A3330' : '#F3EFE6' }); }
    E.person(C('KALLU', { x: 640, y: 1720, h: 700, t, mood: 'sly', prop: 'lantern', armL: 'point', look: [-1, 0.3], blink: B(t, 2) }));
    E.nightTint(0.18); E.vignette(0.55);
  }, { note: 'night: Kallu sneaks, unties goats', board: 0.6 });
  // 7 goats eat
  shot(L(7), (lt, d, t) => {
    const k = seg(lt, 0, d);
    E.khet(t, 'night', { crop: 'chana', eatenFrom: lerp(1200, 0, k) });
    for (let i = 0; i < 4; i++) E.goat(170 + i * 240, 1540 + (i % 2) * 170, 1.15, { t: t + i * 0.7, eat: true, color: i % 2 ? '#3A3330' : '#F3EFE6', dir: i % 2 ? -1 : 1 });
    E.nightTint(0.15); E.vignette(0.5);
    E.sticker('CHABAR CHABAR!', 540, 1150, UI.red, seg(lt, 0.4, 0.7));
  }, { note: 'goats chew the whole field', board: 0.7 });
  cue(L(7) + 0.5, 'pop');
  // 8 back before dawn
  shot(L(8), (lt, d, t) => {
    E.khet(t, 'morning', { crop: 'eaten', split: 540, splitC: '#C9B27A' });
    for (let i = 0; i < 4; i++) { E.khoonta(110 + i * 110, 1400 + (i % 2) * 120, 1); E.goat(160 + i * 110, 1480 + (i % 2) * 120, 0.85, { t: t + i, color: i % 3 ? '#F3EFE6' : '#3A3330', rope: [110 + i * 110, 1340 + (i % 2) * 120] }); }
    E.person(C('KALLU', { x: 760, y: 1780, h: 700, t, mood: 'grin', armR: 'hip', armL: 'point', dir: -1, blink: B(t, 2) }));
    E.sticker('WAPAS KHOONTE PAR!', 300, 1200, UI.orange, seg(t, Wd('वापस', 8), Wd('वापस', 8) + 0.3), [300, 1330]);
  }, { note: 'dawn: goats back on their pegs, Kallu grins', board: 0.8 });
  cue(Wd('वापस', 8), 'pop');
  // 9 panchayat
  shot(L(9), (lt, d, t) => {
    E.chaupal(t, 'day', { banner: 'PANCHAYAT' });
    E.crowd(140, 940, 1230, 8, t, 3, 300);
    E.person(C('SARPANCH', { x: 540, y: 1230, h: 430, t, mood: 'think', armR: 'chin', blink: B(t, 4) }));
    E.person(C('RAMU', { x: 250, y: 1760, h: 640, t, mood: 'sad', armR: 'point', talk: lt < 1.6, blink: B(t, 1) }));
    E.person(C('KALLU', { x: 830, y: 1760, h: 650, t, mood: 'smirk', arms: 'cross', dir: -1, blink: B(t, 2) }));
  }, { note: 'panchayat under the banyan', board: 0.6 });
  // 10 Kallu denies
  shot(L(10), (lt, d, t) => {
    E.chaupal(t, 'day', { chabutra: true });
    E.crowd(120, 960, 1300, 7, t, 5, 330);
    E.person(C('KALLU', { x: 540, y: 2120, h: 1250, t, mood: lt > 1.5 ? 'sly' : 'smirk', armL: 'cross', armR: lt > 1.5 ? 'point' : 'cross', talk: true, blink: B(t, 2), look: [0, 0] }));
  }, { note: 'Kallu close: "saboot hai?"', cam: [540, 900], board: 0.7 });
  // 11 no way out
  shot(L(11), (lt, d, t) => {
    E.khet(t, 'day', { crop: 'eaten' });
    E.person(C('RAMU', { x: 540, y: 1840, h: 760, t, mood: 'worried', armR: 'scratch', armL: 'down', blink: B(t, 1) }));
  }, { note: 'Ramu stuck', board: 0.9,
    over: (lt, d, t) => E.xList(['Baad lagane ke paise nahi', 'Raat bhar jaag nahi sakta', 'Koi gawah nahi'], seg(lt, 0.2, d * 0.7) * 3, 520) });
  cue(L(11) + 0.3, 'pop'); cue(L(11) + 0.3 + (Le(11) - L(11)) * 0.23, 'pop'); cue(L(11) + 0.3 + (Le(11) - L(11)) * 0.46, 'pop');
  // 12 ten rupees
  shot(L(12), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('GAURI', { x: 760, y: 1760, h: 640, t, mood: 'think', armR: 'chin', dir: -1, blink: B(t, 3) }));
    E.person(C('RAMU', { x: 320, y: 1760, h: 680, t, mood: 'think', armR: 'chin', propL: 'coin', armL: 'palm', blink: B(t, 1) }));
    E.person(C('MUNNA', { x: 540, y: 1840, h: 420, t, mood: 'happy', armR: 'wave', blink: B(t, 5) }));
    E.coinBadge('₹10', 540, 720, seg(t, Wd('दस', 12), Wd('दस', 12) + 0.35), t);
  }, { note: 'the ₹10 challenge (family thinks)', board: 0.85 });
  cue(Wd('दस', 12), 'sparkle');
  // 13 goats tell the truth?
  shot(L(13), (lt, d, t) => {
    E.chaupal(t, 'morning', { banner: 'PANCHAYAT' });
    E.crowd(140, 940, 1230, 8, t, 3, 300);
    for (let i = 0; i < 3; i++) E.goat(260 + i * 250, 1800, 1.25, { t: t + i, color: i % 2 ? '#3A3330' : '#F3EFE6', dir: -1 });
    for (let i = 0; i < 3; i++) E.question(260 + i * 250 - 150, 1560, seg(lt, 0.8 + i * 0.25, 1.2 + i * 0.25), t);
  }, { note: 'goats before the panchayat, "?" over their mouths', board: 0.9 });
  cue(L(13) + 0.8, 'pop'); cue(L(13) + 1.05, 'pop'); cue(L(13) + 1.3, 'pop');
  // 14 options + follow
  shot(L(14), (lt, d, t) => {
    E.khet(t, 'day', { crop: 'eaten', med: 540, split: 540, splitC: '#C9B27A' });
    E.person(C('RAMU', { x: 270, y: 1560, h: 640, t, mood: 'think', armR: 'chin', blink: B(t, 1) }));
    E.person(C('KALLU', { x: 800, y: 1560, h: 650, t, mood: 'smirk', arms: 'cross', dir: -1, blink: B(t, 2) }));
    E.options(['Baad lagaye?', 'Kutta paale?', 'Raat ko pehra?'], seg(lt, 0.1, 1.2), 520, t);
  }, { note: 'guesses + follow card', board: 0.85,
    over: (lt, d, t) => E.followCard(OPH(), OPF(), seg(lt, d * 0.45, d * 0.9)) });
  cue(Le(14) - 1.2, 'pop');
  return { shots, cues };
}
const OPH = () => (window.OP.script.handle || '@YourChannel');
const OPF = () => (window.OP.script.followLine || 'Follow for Part 2');

/** the cast sheet (index.html?cast=1): every cast member with name chip, look summary and three expressions */
export function castSheet(script) {
  CAST = script.cast; const keys = Object.keys(CAST);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#20314F'); g.addColorStop(1, '#0F1626'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.font = '900 64px Inter'; ctx.fillStyle = '#FFD23F'; ctx.textAlign = 'center'; ctx.fillText('CAST', 540, 110);
  ctx.font = '800 30px Inter'; ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText((script.title || '').toUpperCase(), 540, 160);
  const n = keys.length, cols = n <= 4 ? 2 : 3, rows = Math.ceil(n / cols), cw = W / cols, rh = (H - 220) / rows;
  keys.forEach((k, i) => {
    const c = CAST[k], col = i % cols, row = Math.floor(i / cols), cx = cw * (col + 0.5), base = 220 + rh * (row + 1) - 110;
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.roundRect(cw * col + 14, 220 + rh * row + 10, cw - 28, rh - 20, 26); ctx.fill();
    const h = Math.min(rh - 220, c.age === 'kid' ? (rh - 220) * 0.68 : rh - 220);
    if (c.animal) { const sc = Math.min(1.4, (cw - 40) / 420); E[c.animal](cx - 70 * sc, base, sc, { t: 0.3, color: c.color, spot: c.spot, dir: c.dir || 1 }); }
    else E.person({ ...c, x: cx, y: base, h, t: 0.3, mood: c.sheetMood || (i % 2 ? 'smirk' : 'happy'), armR: c.prop ? 'hold' : 'down' });
    E.nameTag(c.name, c.role, cx, base + 50, TAGC[c.tag] || UI.green, 1, cw - 90);
  });
}
