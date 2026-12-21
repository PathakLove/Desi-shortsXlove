// Shot list for "Shaadi mein mithai ki chori - Part 1". One shot per script line.
// Cast lives in script.json "cast": DHANNU (villain), RAMU (hero), MUNNI (patni), MUNSHI (panchayat).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as E from './core/desi.js';
const { UI } = E;
const TAGC = { g: UI.green, y: UI.yellow, r: UI.red, b: UI.blue, o: UI.orange, w: '#FFFFFF' };
let CAST = {};
const C = (k, o = {}) => ({ ...CAST[k], ...o });
const nameTag = (k, x, y, p) => E.nameTag(CAST[k].name, CAST[k].role, x, y, TAGC[CAST[k].tag] || UI.green, p);

export function buildShots(script) {
  CAST = script.cast; const shots = [], cues = [];
  const shot = (at, draw, o = {}) => { shots.push({ at, draw, id: `s${shots.length}`, ...o }); cues.push({ t: at, type: 'whoosh', gain: 0.5 }); };
  const cue = (t, type, gain = 1) => cues.push({ t, type, gain });
  const B = E.blinkAt;

  // 0 hook: the empty sweet box, Dhannu shouts at the wedding courtyard
  shot(0, (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('DHANNU', { x: 760, y: 1720, h: 720, t, mood: 'angry', armR: 'point', armL: 'hip', dir: -1, blink: B(t, 2) }));
    E.person(C('RAMU', { x: 300, y: 1760, h: 660, t, mood: 'worried', armR: 'scratch', blink: B(t, 1) }));
    E.sticker('DIBBA GAYAB!', 540, 1200, UI.red, seg(lt, 0.6, 0.9));
  }, { note: 'wedding courtyard: Dhannu points, Ramu worried', board: 0.6 });
  cue(1.0, 'pop');
  // 1 close-up on Ramu, the blame lands on him
  shot(L(1), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('RAMU', { x: 540, y: 2080, h: 1250, t, mood: 'sad', armR: 'scratch', armL: 'shrug', look: [0, 0.6], blink: B(t, 1) }));
    E.mark('!', 280, 780, seg(lt, 0.3, 0.6), t);
  }, { note: 'Ramu close: blamed', cam: [540, 900], board: 0.5 });
  cue(L(1) + 0.4, 'pop');
  // 2 Dhannu shouts "ye chor hai!"
  shot(L(2), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('DHANNU', { x: 540, y: 2120, h: 1250, t, mood: 'angry', armR: 'point', talk: true, blink: B(t, 2), look: [0, 0] }));
  }, { note: 'Dhannu close: "ye chor hai!"', cam: [540, 900], board: 0.6 });
  cue(L(2) + 0.2, 'thud', 0.6);
  // 3 the sly uncle
  shot(L(3), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('DHANNU', { x: 540, y: 1720, h: 740, t, mood: 'smirk', armL: 'hip', armR: 'cross', blink: B(t, 2) }));
    E.mark('?', 280, 900, seg(lt, 0.4, 0.8), t);
  }, { note: 'Dhannu smirks: "aisa shaatir?"', board: 0.5 });
  // 4 rewind
  shot(L(4), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('RAMU', { x: 540, y: 1720, h: 740, t: t - lt * 3, mood: 'sad', armR: 'scratch', armL: 'hip' }));
    E.rewind(seg(lt, 0, d), t);
  }, { note: 'REWIND', punch: 0, zoom: -0.04, board: 0.5 });
  cue(L(4), 'zip');
  // 5 Ramu, the honest helper
  shot(L(5), (lt, d, t) => {
    E.aangan(t, 'dusk', { charpai: true, charpaiX: 620, tulsiX: 960 });
    E.person(C('RAMU', { x: 380, y: 1740, h: 700, t, mood: 'happy', armR: 'wave', talk: lt < 1.5, blink: B(t, 1) }));
    nameTag('RAMU', 380, 1830, seg(lt, 0.2, 0.5));
  }, { note: 'Ramu introduced, name tag', board: 0.7 });
  cue(L(5) + 0.25, 'pop');
  // 6 Dhannu, the bully
  shot(L(6), (lt, d, t) => {
    E.aangan(t, 'dusk', { charpai: true, charpaiX: 620, tulsiX: 960 });
    E.person(C('DHANNU', { x: 660, y: 1740, h: 740, t, mood: 'sly', armL: 'hip', armR: 'hip', lathi: true, dir: -1, blink: B(t, 2) }));
    nameTag('DHANNU', 660, 1830, seg(lt, 0.2, 0.5));
  }, { note: 'Dhannu introduced, lathi in hand', board: 0.7 });
  cue(L(6) + 0.25, 'pop');
  // 7 the sweet box is handed over at night (Ramu holds the bag)
  shot(L(7), (lt, d, t) => {
    E.aangan(t, 'night', { charpai: false, tulsiX: 960 });
    E.person(C('RAMU', { x: 540, y: 1720, h: 740, t, mood: 'happy', prop: 'bag', armR: 'reach', blink: B(t, 1) }));
    E.nightTint(0.15); E.vignette(0.5);
  }, { note: 'night: Ramu receives the sweet box', board: 0.6 });
  // 8 Ramu puts it in a corner
  shot(L(8), (lt, d, t) => {
    E.aangan(t, 'night', { charpai: false, tulsiX: 960 });
    E.person(C('RAMU', { x: 540, y: 1720, h: 740, t, mood: 'think', armR: 'point', blink: B(t, 1) }));
    E.tag('MITHAI KA DIBBA', 540, 1080, UI.yellow, 30, seg(lt, 0.3, 0.6));
    E.nightTint(0.15); E.vignette(0.5);
  }, { note: 'Ramu points at the corner, "koi nahi chhuega"', board: 0.7 });
  // 9 morning: box is empty
  shot(L(9), (lt, d, t) => {
    E.aangan(t, 'morning', { charpai: false, tulsiX: 960 });
    E.sticker('KHAALI!', 540, 1180, UI.red, seg(lt, 0.4, 0.7));
    E.mark('?', 760, 1080, seg(lt, 0.2, 0.5), t);
  }, { note: 'morning: empty corner, "KHAALI!"', board: 0.6 });
  cue(L(9) + 0.4, 'pop');
  // 10 Dhannu raises the alarm, blames Ramu
  shot(L(10), (lt, d, t) => {
    E.aangan(t, 'morning', { charpai: false, tulsiX: 960 });
    E.person(C('DHANNU', { x: 700, y: 1720, h: 740, t, mood: 'angry', armR: 'point', talk: true, blink: B(t, 2), dir: -1 }));
    E.person(C('RAMU', { x: 300, y: 1800, h: 640, t, mood: 'worried', armR: 'scratch', blink: B(t, 1) }));
  }, { note: 'Dhannu shouts, points at Ramu', board: 0.7 });
  // 11 panchayat under the banyan
  shot(L(11), (lt, d, t) => {
    E.chaupal(t, 'day', { banner: 'PANCHAYAT' });
    E.crowd(140, 940, 1230, 8, t, 3, 300);
    E.person(C('MUNSHI', { x: 540, y: 1230, h: 430, t, mood: 'think', armR: 'chin', blink: B(t, 4) }));
    E.person(C('RAMU', { x: 250, y: 1760, h: 640, t, mood: 'sad', armR: 'point', blink: B(t, 1) }));
    E.person(C('DHANNU', { x: 830, y: 1760, h: 650, t, mood: 'smirk', arms: 'cross', dir: -1, blink: B(t, 2) }));
  }, { note: 'panchayat under the banyan', board: 0.6 });
  // 12 Dhannu's close-up: "saboot hai tere paas?"
  shot(L(12), (lt, d, t) => {
    E.chaupal(t, 'day', { chabutra: true });
    E.crowd(120, 960, 1300, 7, t, 5, 330);
    E.person(C('DHANNU', { x: 540, y: 2120, h: 1250, t, mood: lt > 1.5 ? 'sly' : 'smirk', armL: 'cross', armR: lt > 1.5 ? 'point' : 'cross', talk: true, blink: B(t, 2), look: [0, 0] }));
  }, { note: 'Dhannu close: "saboot hai?"', cam: [540, 900], board: 0.7 });
  // 13 Ramu stuck, X-list of blocked options
  shot(L(13), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('RAMU', { x: 540, y: 1840, h: 760, t, mood: 'worried', armR: 'scratch', armL: 'hip', blink: B(t, 1) }));
  }, { note: 'Ramu stuck', board: 0.9,
    over: (lt, d, t) => E.xList(['Jurmane ke paise nahi', 'Koi gawah nahi', 'Koi saboot nahi'], seg(lt, 0.2, d * 0.7) * 3, 520) });
  cue(L(13) + 0.3, 'pop'); cue(L(13) + 0.3 + (Le(13) - L(13)) * 0.23, 'pop'); cue(L(13) + 0.3 + (Le(13) - L(13)) * 0.46, 'pop');
  // 14 night: nobody saw anything
  shot(L(14), (lt, d, t) => {
    E.aangan(t, 'night', { charpai: true, charpaiX: 620, tulsiX: 960 });
    E.person(C('MUNNI', { x: 300, y: 1740, h: 680, t, mood: 'think', armR: 'chin', blink: B(t, 3) }));
    E.mark('zz', 760, 980, seg(lt, 0.3, 0.7), t);
    E.nightTint(0.2); E.vignette(0.55);
  }, { note: 'night: everyone asleep, zz marks', board: 0.6 });
  // 15 the fine
  shot(L(15), (lt, d, t) => {
    E.chaupal(t, 'day', { banner: 'PANCHAYAT' });
    E.crowd(140, 940, 1230, 8, t, 3, 300);
    E.person(C('MUNSHI', { x: 540, y: 1230, h: 430, t, mood: 'angry', armR: 'point', blink: B(t, 4) }));
    E.person(C('RAMU', { x: 300, y: 1760, h: 640, t, mood: 'sad', armR: 'scratch', blink: B(t, 1) }));
    E.coinBadge('₹5000', 540, 760, seg(lt, 0.5, 0.9), t);
  }, { note: 'Munshi gives the fine, ₹5000 badge', board: 0.8 });
  cue(L(15) + 0.5, 'thud', 0.8);
  // 16 Ramu's only road: catch the thief
  shot(L(16), (lt, d, t) => {
    E.aangan(t, 'dusk', { charpai: false, tulsiX: 960 });
    E.person(C('RAMU', { x: 540, y: 1840, h: 760, t, mood: 'think', armR: 'chin', blink: B(t, 1) }));
    E.mark('idea', 800, 1000, seg(lt, 0.4, 0.8), t);
  }, { note: 'Ramu resolves: "chor ko pakadna"', board: 0.6 });
  cue(L(16) + 0.4, 'sparkle');
  // 17 the challenge: ₹5 budget
  shot(L(17), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('MUNNI', { x: 740, y: 1760, h: 640, t, mood: 'think', armR: 'chin', dir: -1, blink: B(t, 3) }));
    E.person(C('RAMU', { x: 320, y: 1760, h: 680, t, mood: 'think', armR: 'chin', propL: 'coin', armL: 'palm', blink: B(t, 1) }));
    E.coinBadge('₹5', 540, 720, seg(lt, 0.6, 0.9), t);
  }, { note: 'the ₹5 challenge (family thinks)', board: 0.85 });
  cue(L(17) + 0.6, 'sparkle');
  // 18 CTA: guess pills + follow card
  shot(L(18), (lt, d, t) => {
    E.aangan(t, 'day', { charpai: false, tulsiX: 960 });
    E.person(C('RAMU', { x: 270, y: 1560, h: 640, t, mood: 'think', armR: 'chin', blink: B(t, 1) }));
    E.person(C('MUNNI', { x: 800, y: 1560, h: 650, t, mood: 'happy', armR: 'wave', dir: -1, blink: B(t, 3) }));
    E.options(['Raat ko pehra?', 'Kutta paale?', 'Mama se poochhe?'], seg(lt, 0.1, 1.2), 520, t);
  }, { note: 'guesses + follow card', board: 0.85,
    over: (lt, d, t) => E.followCard(OPH(), OPF(), seg(lt, d * 0.45, d * 0.9)) });
  cue(Le(18) - 1.2, 'pop');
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
