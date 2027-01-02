/** Arus: helai-helai sutra yang mengalir di sepanjang pita yang melengkung (aliran di Sankey). Murni, tanpa DOM. */
import { BAYER, TAU } from "./engine";
import type { Moment } from "./hills";

/** Pita dari kiri ke kanan. from dan to = tepi atasnya di kedua ujung, size = tebalnya; semuanya bagian dari tinggi kanvas (0..1). */
export type Flow = { type: "flow"; from: number; to: number; size: number; /** di bagian mana beloknya selesai (0..1); sisanya lurus */ bend?: number; /** supaya dua pita tidak kembar */ seed?: number };

/** Lengkung pitanya: t 0..1 => [mendatar, tegak], keduanya 0..1. Bezier, pegangannya di tengah. */
export const course = (t: number) => [1.5 * t - 1.5 * t * t + t ** 3, t * t * (3 - 2 * t)] as const;

/* Dua lapis helai, disimpan sebagai tabel yang dipakai semua pita: 128 baris (melintang) × 512 langkah (sepanjang), berulang di kedua arah. */
const LANES = 128, LONG = 512, MASK = LONG - 1;
/** long, wide = ukuran satu helai (sel); knots = banyaknya helai sepanjang satu putaran; share = bagiannya dari jumlah kedua lapis. */
const LAYERS = [
  { long: 62, wide: 11, knots: 8, strands: 16, share: 0.58, pace: 1 },
  { long: 38, wide: 4.6, knots: 12, strands: 32, share: 0.42, pace: 1.6 }, // lebih tipis dan lebih cepat, jadi polanya tidak pernah terlihat berulang
];
const smooth = (v: number) => v * v * (3 - 2 * v);

let sheets: Uint8Array[] | undefined;
const weave = () => (sheets ??= LAYERS.map(({ knots, strands, share }, layer) => {
  let r = 7 + 92 * layer; // acak, tapi selalu sama
  const knot = Float32Array.from({ length: knots * strands }, () => (r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const sheet = new Uint8Array(LANES * LONG);
  for (let y = 0; y < LANES; y++) {
    const v = (y / LANES) * strands, row = Math.floor(v), down = smooth(v - row), next = (row + 1) % strands;
    for (let x = 0; x < LONG; x++) {
      const u = (x / LONG) * knots, col = Math.floor(u), over = smooth(u - col), beside = (col + 1) % knots;
      const at = (line: number) => knot[line * knots + col] * (1 - over) + knot[line * knots + beside] * over;
      sheet[y * LONG + x] = (at(row) * (1 - down) + at(next) * down) * share * 255;
    }
  }
  return sheet;
}));

/** Seberapa terang, untuk jumlah kedua lapis (0..255). */
const SHINE = Float32Array.from({ length: 256 }, (_, i) => 0.85 * (smooth(Math.min(1, Math.max(0, (i / 255 - 0.3) / 0.52))) - 0.42));

type Options = Omit<Flow, "type"> & { cols: number; rows: number; levels: number; spread?: number; /** sel per detik */ pace: number };

export function flow({ cols, rows, levels, from, to, size, bend = 1, seed = 0, spread = 0.5, pace }: Options) {
  const top = levels - 1;
  const thick = size * rows;
  const room = Math.min(1, thick / 40); // pita tipis tidak punya ruang untuk meliuk
  const STEPS = 200;
  const way = Array.from({ length: STEPS + 1 }, (_, i) => { const [x, y] = course(i / STEPS); return { x: x * bend * cols, y: (from + (to - from) * y) * rows, run: 0 }; });
  way.push({ x: cols + 1, y: to * rows, run: 0 });
  for (let i = 1; i < way.length; i++) way[i].run = way[i - 1].run + Math.hypot(way[i].x - way[i - 1].x, way[i].y - way[i - 1].y);
  const length = way[STEPS + 1].run;

  const index: number[] = [], base: number[] = [], shine: number[] = [], spots: number[][] = [[], []];
  let j = 0;
  for (let x = 0; x < cols; x++) {
    while (j < STEPS && way[j + 1].x < x + 0.5) j++;
    const [a, b] = [way[j], way[j + 1]];
    const k = Math.min(1, (x + 0.5 - a.x) / (b.x - a.x));
    const edge = a.y + k * (b.y - a.y);
    const slope = (b.y - a.y) / (b.run - a.run); // sinus kemiringannya: muka arusnya tegak lurus jalannya
    const lean = Math.abs(b.y - a.y) / (b.x - a.x); // di tempat curam satu kolom memuat lebih banyak sel tepi
    for (let y = Math.max(0, Math.floor(edge - 1 - lean)); y < Math.min(rows, edge + thick + 1 + lean); y++) {
      const c = Math.min(1, Math.max(0, (y + 0.5 - edge) / thick));
      const s = a.run + k * (b.run - a.run) + (c - 0.5) * thick * slope;
      const far = Math.min(1, Math.max(0, s / length));
      const t = 0.33 + 0.65 * far;
      index.push(y * cols + x);
      base.push(256 * (top * (t + spread * (BAYER[((y & 3) << 2) | (x & 3)] - 0.5)) + 0.5));
      shine.push(256 * top * (1 - 0.35 * far));
      const strand = c * thick + room * (2.6 * Math.sin(TAU * (s / 170 + 0.1)) + 1.1 * Math.sin(TAU * (s / 73 + c / 2)));
      const run = s + 16 * room * (2 * c - 1) ** 2; // di tengah mendahului, di tepi tertahan
      LAYERS.forEach(({ long, wide, knots, strands }, i) => {
        const lane = Math.floor(((strand / wide + 5.3 * seed + 3) / strands) * LANES) & (LANES - 1);
        spots[i].push((lane * LONG) | (Math.floor(((run + 41 * seed) / long / knots) * LONG) & MASK));
      });
    }
  }
  const cells = { index: Uint32Array.from(index), base: Int16Array.from(base), shine: Int16Array.from(shine), a: Uint16Array.from(spots[0]), b: Uint16Array.from(spots[1]) };
  const [A, B] = weave();
  const travel = LAYERS.map((l) => (pace * l.pace * LONG) / (l.long * l.knots)); // langkah tabel per detik

  return (out: Uint32Array, colors: Uint32Array, { time }: Pick<Moment, "time">) => {
    const { index, base, shine, a, b } = cells;
    const [da, db] = travel.map((v) => Math.floor(v * time) & MASK);
    for (let i = 0; i < index.length; i++) {
      const light = SHINE[A[(a[i] & ~MASK) | ((a[i] - da) & MASK)] + B[(b[i] & ~MASK) | ((b[i] - db) & MASK)]];
      const k = (base[i] - shine[i] * light) >> 8;
      out[index[i]] = colors[k < 0 ? 0 : k > top ? top : k];
    }
  };
}
