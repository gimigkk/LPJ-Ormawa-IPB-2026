/**
 * Mesin dither. Murni, tanpa DOM: compile() menghitung semua yang tetap sekali per ukuran,
 * render() cuma menjumlah dan melihat tabel, jadi aman dipanggil tiap frame.
 */
const TAU = Math.PI * 2;

/** Bayer 4x4, fasenya sama dengan tekstur di Figma. */
const BAYER = Float32Array.of(15, 7, 13, 5, 3, 11, 1, 9, 12, 4, 14, 6, 0, 8, 2, 10).map((v) => (v + 0.5) / 16);

/** Gradien bar hasil ukur dari Figma: naik searah tumbuh, miring, satu gelombang. */
const WAVE = { base: 0.18, along: 0.86, skew: -0.22, amp: 0.065, kc: 1.3, ka: -0.6, phase: 0 };
export type Wave = Partial<typeof WAVE>;

/** a posisi searah tumbuh 0..1, c posisi melintang 0..1, d jarak tempuh gelombang (sel). */
type Spot = { a: number; c: number; d: number };
type Probe = (x: number, y: number, o: Spot) => boolean;

export type Shape =
  /** start = bagian awal yang tertutup bar lain (0..1); gradasinya baru mulai di situ. */
  | { type: "bar"; dir?: "right" | "up" | "down"; start?: number }
  | { type: "mist" }
  | { type: "cloud" }
  | { type: "dune"; seed?: number }
  | { type: "crumble" };

/** Bentuk = (cols, rows) => (x, y, o) => apakah sel ini diisi. */
function probe(shape: Shape, cols: number, rows: number): Probe {
  switch (shape.type) {
    case "bar": {
      const { dir = "right", start = 0 } = shape;
      const vertical = dir !== "right";
      const len = vertical ? rows : cols;
      const wide = vertical ? cols : rows;
      return (x, y, o) => {
        const along = vertical ? y : x;
        const cross = vertical ? x : y;
        const p = dir === "up" ? len - 1 - along : along;
        o.a = Math.max(0, ((p + 0.5) / len - start) / (1 - start));
        o.c = (cross + 0.5) / wide;
        o.d = p - 0.8 * cross;
        return true;
      };
    }

    /* Cahaya dari pojok kanan atas, habis di kiri bawah. */
    case "mist":
      return (x, y, o) => {
        o.a = Math.max(0, 1 - Math.hypot((cols - x) / cols, y / rows));
        o.c = 0.5;
        o.d = x + y;
        return o.a > 0;
      };

    /* Awan lonjong, paling pekat di tengah. */
    case "cloud":
      return (x, y, o) => {
        o.a = Math.max(0, 1 - Math.hypot((2 * x) / cols - 1, (2 * y) / rows - 1));
        o.c = 0.5;
        o.d = x + y;
        return o.a > 0;
      };

    /* Lipatan kain gelap: tiap lapis terang di punggungnya, lalu meredup ke bawah. */
    case "dune": {
      const { seed = 0 } = shape;
      // [tinggi, ayunan, rapat, geser, terang], depan ke belakang
      const folds = [[0.86, 0.2, 0.31, 0.3, 0.7], [0.5, 0.3, 0.23, 0.72, 0.9], [0.1, 0.34, 0.17, 0.1, 1]];
      const mid = rows / 2;
      return (x, y, o) => {
        const u = (x - cols) / mid; // dihitung dari kanan, supaya lipatannya sama di lebar berapa pun
        const v = y / rows;
        const ridge = ([h, a, f, p]: number[]) => h + a * Math.sin(TAU * (f * u + p + seed));
        const at = folds.findIndex((f) => v > ridge(f));
        const crest = at < 0 ? 0 : ridge(folds[at]);
        o.a = (at < 0 ? 0.1 : folds[at][4] * Math.exp((crest - v) / 0.5)) * (0.1 + 0.9 * (x / cols) ** 1.3);
        o.c = v;
        o.d = 0.6 * x + 1.1 * (y - crest * rows) + 40 * at; // kilaunya mengikuti punggung lipatan, tiap lapis beda giliran
        return true;
      };
    }

    /* Pita yang ujung kanannya pecah jadi balok-balok. */
    case "crumble":
      return (x, y, o) => {
        const luck = Math.sin((x >> 1) * 12.9898 + y * 78.233) * 43758.5453;
        o.a = o.c = o.d = 0;
        return luck - Math.floor(luck) > ((x >> 1) + 0.6) / (cols / 2);
      };
  }
}

export type Compiled = ReturnType<typeof compile>;
type CompileOptions = { cols: number; rows: number; levels: number; shape?: Shape; spread?: number; wave?: Wave; wavelength?: number };

/** Hitung bagian yang tetap. `wavelength` dalam sel. */
export function compile({ cols, rows, levels, shape = { type: "bar" }, spread = 0.5, wave, wavelength = 75 }: CompileOptions) {
  const at = probe(shape, cols, rows);
  const w = { ...WAVE, ...wave };
  const top = levels - 1;
  const size = cols * rows;
  const index = new Uint32Array(size);
  const base = new Int16Array(size);
  const crest = new Uint8Array(size);
  const o = { a: 0, c: 0, d: 0 };
  let n = 0;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (!at(x, y, o)) continue;
      const b = BAYER[((y & 3) << 2) | (x & 3)];
      const t = w.base + w.along * o.a + w.skew * o.c + w.amp * Math.sin(TAU * (w.kc * o.c + w.ka * o.a + w.phase));
      index[n] = y * cols + x;
      base[n] = Math.round((top * (t + spread * (b - 0.5)) + 0.5) * 256);
      crest[n] = Math.floor((o.d / wavelength) * 256);
      n++;
    }
  }
  return { cols, rows, top, index: index.subarray(0, n), base: base.subarray(0, n), crest: crest.subarray(0, n) };
}

/** Hex atau "transparent" -> piksel RGBA 32-bit. */
export const pack = (ramp: string[]) =>
  Uint32Array.from(ramp, (hex) => {
    if (hex === "transparent") return 0;
    const n = parseInt(hex.slice(1), 16);
    return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
  });

const LIFT = 2.5; // cukup untuk menutup gradien yang curam sekalipun
const swell = new Int16Array(256);
let swellHeight = -1; // tabel gelombang cuma dihitung ulang kalau tingginya berubah

/**
 * Tulis piksel ke `out` (sepanjang cols × rows). travel 0..1 = posisi gelombang, gain = tingginya.
 * lift menggeser semua sel di ramp: -1 = semuanya warna pertama, 0 = apa adanya.
 */
export function render({ index, base, crest, top }: Compiled, out: Uint32Array, colors: Uint32Array, travel = 0, gain = 0, lift = 0) {
  const offset = Math.round(lift * LIFT * top * 256);
  const shift = Math.floor(travel * 256);
  const height = gain * top * 256;
  if (height !== swellHeight) {
    swellHeight = height;
    for (let i = 0; i < 256; i++) swell[i] = Math.sin((i / 256) * TAU) * height;
  }
  for (let i = 0; i < index.length; i++) {
    const k = (base[i] + offset + swell[(crest[i] - shift) & 255]) >> 8;
    out[index[i]] = colors[k < 0 ? 0 : k > top ? top : k];
  }
}
