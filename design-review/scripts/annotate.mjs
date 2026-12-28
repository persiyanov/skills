// Draws a design review's numbered marks and notes on a screenshot, as one HTML page to
// screenshot. It works on any PNG, so a running app and a Paper frame give the same sheet.
//
//   node annotate.mjs marks.json sheet.html     (prints the viewport to screenshot it at)
//
// marks.json, with image paths relative to it and boxes as [x, y, width, height] in the
// screen's own pixels, measured in the page or on Paper, before any crop:
//
//   { "title": "People list, 1440 px",
//     "before": { "image": "people.png", "scale": 2, "crop": [240, 0, 900, 700] },
//     "marks": [{ "n": 1, "problem": "...", "fix": "...", "before": [264, 80, 120, 32] }] }
//
// "scale" is the screenshot's device pixel ratio, 1 when left out, and "crop" is optional.
// With only "before", each note holds the problem and its proposed fix. Add "after", in the
// same form as "before", and an "after" box to each mark, and the sheet shows the two
// screens side by side, with the problems under the first and the fixes under the second.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const [marksPath, outPath] = process.argv.slice(2);
if (!marksPath || !outPath) throw new Error('usage: node annotate.mjs marks.json sheet.html');
const sheet = JSON.parse(readFileSync(marksPath, 'utf8'));
const pair = Boolean(sheet.after);
const escape = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const load = side => {
  const { image, scale = 1, crop } = sheet[side];
  const png = readFileSync(resolve(dirname(marksPath), image));
  if (png.toString('latin1', 1, 4) !== 'PNG') throw new Error(image + ' is not a PNG');
  const full = { w: png.readUInt32BE(16) / scale, h: png.readUInt32BE(20) / scale };
  const [x, y, w, h] = crop ?? [0, 0, full.w, full.h];
  if (x < 0 || y < 0 || x + w > full.w + 1 || y + h > full.h + 1) throw new Error(side + ' crop is outside its ' + full.w + '×' + full.h + ' image');
  return { x, y, w, h, full, src: 'data:image/png;base64,' + png.toString('base64') };
};
const screens = pair ? { before: load('before'), after: load('after') } : { before: load('before') };

const numbers = new Set();
for (const m of sheet.marks) {
  if (numbers.has(m.n)) throw new Error('two marks are numbered ' + m.n);
  numbers.add(m.n);
  if (!m.problem || !m.fix) throw new Error('mark ' + m.n + ' needs a problem and a fix');
  for (const [side, s] of Object.entries(screens)) {
    if (m[side]?.length !== 4) throw new Error('mark ' + m.n + ' needs a "' + side + '" box');
    const [x, y, w, h] = m[side];
    if (x + w <= s.x || y + h <= s.y || x >= s.x + s.w || y >= s.y + s.h) throw new Error('mark ' + m.n + ' is outside the ' + side + ' screen');
  }
}

// Notes are read in a chat, where the sheet is scaled down to fit, so the type grows with
// the sheet's width. A small crop still leaves its notes a column wide enough to read.
const NOTES = 320;
const columns = pair
  ? [Math.max(screens.before.w, NOTES), Math.max(screens.after.w, NOTES)]
  : [screens.before.w, Math.max(screens.before.w * 0.5, NOTES)];
const width = Math.round((columns[0] + columns[1]) * 1.05);
const type = Math.max(14, Math.round(width / 62));
const pad = Math.round(type * 1.5);
const badge = Math.round(type * 1.5);
const mark = Math.round(type * 1.1);

const screen = side => {
  const s = screens[side];
  const marks = sheet.marks.map(m => {
    const [x, y, w, h] = m[side];
    const gap = 4;
    const left = Math.max(x - s.x - gap, 2), top = Math.max(y - s.y - gap, 2);
    const right = Math.min(x - s.x + w + gap, s.w - 2), bottom = Math.min(y - s.y + h + gap, s.h - 2);
    return '<i class="box" style="left:' + left + 'px;top:' + top + 'px;width:' + (right - left) + 'px;height:' + (bottom - top) + 'px"></i>' +
      '<b class="n">' + m.n + '</b>';
  }).join('');
  return '<div class="screen ' + side + '" style="width:' + s.w + 'px;height:' + s.h + 'px">' +
    '<img src="' + s.src + '" style="left:' + -s.x + 'px;top:' + -s.y + 'px;width:' + s.full.w + 'px;height:' + s.full.h + 'px">' + marks + '</div>';
};
// Runs in the sheet: puts each number beside its box, or in a corner inside it, wherever
// the screen is emptiest and no other box or number sits.
const placeNumbers = () => {
  for (const screen of document.querySelectorAll('.screen')) {
    const img = screen.querySelector('img');
    const W = screen.clientWidth, H = screen.clientHeight;
    const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H });
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, img.offsetLeft, img.offsetTop, img.offsetWidth, img.offsetHeight);
    const rect = el => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    const taken = [...screen.querySelectorAll('.box')].map(rect);
    const overlap = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
    const busy = r => {
      const { data } = ctx.getImageData(r.x, r.y, r.w, r.h);
      const light = [];
      for (let i = 0; i < data.length; i += 4) light.push(data[i] + data[i + 1] + data[i + 2]);
      const usual = [...light].sort((a, b) => a - b)[light.length >> 1];
      return light.filter(l => Math.abs(l - usual) > 60).length;
    };
    for (const n of screen.querySelectorAll('.n')) {
      const b = rect(n.previousElementSibling), d = n.offsetWidth;
      const others = taken.filter(o => o.x !== b.x || o.y !== b.y || o.w !== b.w || o.h !== b.h);
      const xs = [b.x - d - 3, b.x, b.x + (b.w - d) / 2, b.x + b.w - d, b.x + b.w + 3];
      const ys = [b.y - d - 3, b.y, b.y + (b.h - d) / 2, b.y + b.h - d, b.y + b.h + 3];
      const spots = ys.flatMap((y, i) => xs.filter((_, j) => i === 0 || i === 4 || j === 0 || j === 4).map(x => ({ x: Math.round(x), y: Math.round(y), w: d, h: d })))
        .concat([b.y + 5, b.y + b.h - d - 5].flatMap(y => [b.x + 5, b.x + b.w - d - 5].map(x => ({ x: Math.round(x), y: Math.round(y), w: d, h: d }))))
        .map(r => ({ ...r, x: Math.min(Math.max(r.x, 2), W - d - 2), y: Math.min(Math.max(r.y, 2), H - d - 2) }));
      const cost = new Map(spots.map(r => [r, busy(r) + 4 * others.reduce((t, o) => t + overlap(r, o), 0)]));
      const best = spots.reduce((a, r) => (cost.get(r) < cost.get(a) ? r : a));
      n.style.left = best.x + 'px';
      n.style.top = best.y + 'px';
      taken.push(best);
    }
  }
};
const note = (m, parts) => '<div class="note"><b class="n">' + m.n + '</b><div>' + parts + '</div></div>';
const line = (text, label = '') => '<p>' + label + escape(text) + '</p>';

const body = pair
  ? '<div class="pair" style="grid-template-columns:' + columns[0] + 'fr ' + columns[1] + 'fr">' +
    '<h2 class="red">Before</h2><h2 class="green">After</h2>' + screen('before') + screen('after') +
    sheet.marks.map(m => '<div class="before">' + note(m, line(m.problem)) + '</div><div class="after">' + note(m, line(m.fix)) + '</div>').join('') + '</div>'
  : '<div class="single">' + screen('before') + '<div class="notes before">' + sheet.marks.map(m => note(m, line(m.problem, '<strong class="red">Problem</strong> ') + line(m.fix, '<strong class="green">Proposed</strong> '))).join('') + '</div></div>';

writeFileSync(outPath, '<!doctype html><meta charset="utf-8"><title>' + escape(sheet.title ?? 'Design review') + '</title><style>' +
  '*{box-sizing:border-box;margin:0}body{width:' + (width + 2 * pad) + 'px;padding:' + pad + 'px;background:#fff;color:#1b1f24;font:' + type + 'px/1.4 system-ui,sans-serif}' +
  'h1{font-size:1.15em;margin-bottom:.8em}h2{font-size:1em}.red{color:#c0261c}.green{color:#05703f}' +
  '.single{display:flex;gap:' + pad + 'px;align-items:flex-start}.notes{flex:1;display:grid;gap:1.1em}' +
  '.pair{display:grid;gap:.8em ' + pad + 'px;align-items:start}' +
  '.screen{position:relative;overflow:hidden;flex:none;outline:1px solid #d5d9de}.screen img{position:absolute;max-width:none}' +
  '.note{display:flex;gap:.6em}.note>div{display:grid;gap:.3em}.note p{overflow-wrap:anywhere}' +
  '.before{--mark:#c0261c}.after{--mark:#05703f}' +
  '.box{position:absolute;border:3px solid var(--mark);border-radius:6px;box-shadow:0 0 0 2px #fff,inset 0 0 0 1px #fff}' +
  '.n{flex:none;display:grid;place-items:center;width:' + badge + 'px;height:' + badge + 'px;border-radius:50%;background:var(--mark);color:#fff;font-size:.85em;line-height:1}' +
  '.screen .n{position:absolute;z-index:1;width:' + mark + 'px;height:' + mark + 'px;font-size:' + Math.round(mark * 0.62) + 'px;box-shadow:0 0 0 2px #fff}' +
  '</style>' + (sheet.title ? '<h1>' + escape(sheet.title) + '</h1>' : '') + body + '<script>addEventListener("load", ' + placeNumbers + ')</scr' + 'ipt>');
console.log(JSON.stringify({ viewport: width + 2 * pad, screenshot: 'full page' }));
