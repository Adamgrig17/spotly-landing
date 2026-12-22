// Spotly · ζωντανή αντίστροφη μέτρηση για email (animated GIF, 60 καρέ = 60 δευτερόλεπτα)
import { createCanvas, GlobalFonts, type SKRSContext2D } from '@napi-rs/canvas';
import { GifWriter } from 'omggif';
import path from 'node:path';

type RGB = [number, number, number];

const FONT_DIR = process.env.COUNTDOWN_FONT_DIR || path.join(process.cwd(), 'lib', 'email-countdown', 'fonts');
GlobalFonts.registerFromPath(path.join(FONT_DIR, 'DejaVuSans-Bold.ttf'), 'CDBold');
GlobalFonts.registerFromPath(path.join(FONT_DIR, 'DejaVuSans.ttf'), 'CDReg');

const W = 1200, H = 340, FRAMES = 60;
const TARGET = Date.parse('2027-01-01T00:00:00+02:00'); // μεσάνυχτα ώρα Ελλάδας
const BG: RGB = [7, 11, 9], TILE: RGB = [15, 36, 28], GOLD: RGB = [233, 201, 122], GOLDD: RGB = [184, 137, 58], WHITE: RGB = [255, 255, 255], MUT: RGB = [143, 154, 148];

// σταθερή παλέτα 256 χρωμάτων: διαβαθμίσεις ανάμεσα στα χρώματα του σχεδίου
const mix = (a: RGB, b: RGB, t: number): RGB => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as RGB;
const PAL: RGB[] = [];
for (const [a, b, n] of [[BG, GOLD, 48], [TILE, GOLD, 48], [BG, GOLDD, 24], [TILE, GOLDD, 24], [BG, MUT, 24], [TILE, WHITE, 24], [BG, TILE, 16], [GOLDD, GOLD, 24], [BG, WHITE, 24]] as [RGB, RGB, number][])
  for (let i = 0; i < n; i++) PAL.push(mix(a, b, i / (n - 1)));
while (PAL.length < 256) PAL.push(BG);
const PALINT = PAL.map(([r, g, b]) => (r << 16) | (g << 8) | b);
const cache = new Map<number, number>();
function nearest(r: number, g: number, b: number): number {
  const k = (r << 16) | (g << 8) | b; const v = cache.get(k); if (v !== undefined) return v;
  let best = 0, bd = 1e9;
  for (let i = 0; i < PAL.length; i++) { const p = PAL[i]; const d = (p[0] - r) ** 2 + (p[1] - g) ** 2 + (p[2] - b) ** 2; if (d < bd) { bd = d; best = i; } }
  cache.set(k, best); return best;
}

const TILES: [string, number][] = [['ΗΜΕΡΕΣ', 0], ['ΩΡΕΣ', 1], ['ΛΕΠΤΑ', 2], ['ΔΕΥΤ.', 3]];
const TW = 232, TH = 200, GAP = 64, X0 = (W - (4 * TW + 3 * GAP)) / 2, TY = 22;
const rgb = (c: RGB) => `rgb(${c[0]},${c[1]},${c[2]})`;

function rr(ctx: SKRSContext2D, x: number, y: number, w: number, h: number, r: number) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

function drawFrame(ctx: SKRSContext2D, secsLeft: number) {
  ctx.fillStyle = rgb(BG); ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  if (secsLeft <= 0) {
    ctx.fillStyle = rgb(GOLD); ctx.font = '700 104px CDBold'; ctx.fillText('Καλή χρονιά!', W / 2, 170);
    ctx.fillStyle = rgb(MUT); ctx.font = '400 30px CDReg'; ctx.fillText('ΚΑΛΩΣ ΗΡΘΕΣ, 2027', W / 2, 240);
    return;
  }
  const d = Math.floor(secsLeft / 86400), h = Math.floor(secsLeft % 86400 / 3600), m = Math.floor(secsLeft % 3600 / 60), s = secsLeft % 60;
  const vals = [d, h, m, s].map((v) => String(v).padStart(2, '0'));
  TILES.forEach(([label, i]) => {
    const x = X0 + i * (TW + GAP);
    rr(ctx, x, TY, TW, TH, 26); ctx.fillStyle = rgb(TILE); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgb(GOLDD); ctx.stroke();
    const g = ctx.createLinearGradient(0, TY + 40, 0, TY + 160); g.addColorStop(0, rgb(mix(GOLD, WHITE, 0.25))); g.addColorStop(1, rgb(GOLDD));
    ctx.fillStyle = g; ctx.font = '700 120px CDBold'; ctx.fillText(vals[i], x + TW / 2, TY + 148);
    ctx.fillStyle = rgb(MUT); ctx.font = '400 36px CDReg'; ctx.fillText(label.split('').join(String.fromCharCode(8202)), x + TW / 2, TY + TH + 64);
    if (i < 3) { ctx.fillStyle = rgb(GOLDD); ctx.font = '700 80px CDBold'; ctx.fillText(':', x + TW + GAP / 2, TY + 128); }
  });
}

export function renderCountdownGif(now: number = Date.now()): Buffer {
  const start = Math.max(0, Math.floor((TARGET - now) / 1000));
  const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
  const buf = Buffer.alloc(W * H * FRAMES + 1024 * 1024);
  const gw = new GifWriter(buf, W, H, { palette: PALINT, loop: undefined }); // χωρίς loop: μένει στο τελευταίο καρέ
  let prev: Uint8Array | null = null;
  const n = start <= 0 ? 1 : FRAMES;
  for (let f = 0; f < n; f++) {
    drawFrame(ctx, Math.max(0, start - f));
    const px = ctx.getImageData(0, 0, W, H).data, idx = new Uint8Array(W * H);
    for (let i = 0, j = 0; i < idx.length; i++, j += 4) idx[i] = nearest(px[j], px[j + 1], px[j + 2]);
    if (!prev) { gw.addFrame(0, 0, W, H, idx, { delay: 100 }); prev = idx; continue; }
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (idx[k] !== prev[k]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    if (x1 < 0) { x0 = 0; y0 = 0; x1 = 0; y1 = 0; }
    const w = x1 - x0 + 1, h = y1 - y0 + 1, sub = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) sub.set(idx.subarray((y0 + y) * W + x0, (y0 + y) * W + x0 + w), y * w);
    gw.addFrame(x0, y0, w, h, sub, { delay: 100, disposal: 1 });
    prev = idx;
  }
  return buf.subarray(0, gw.end());
}
