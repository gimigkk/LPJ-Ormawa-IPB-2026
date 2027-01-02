/**
 * Mesin dither. Murni, tanpa DOM: compile() menghitung semua yang tetap sekali per ukuran,
 * render() cuma menjumlah dan melihat tabel, jadi aman dipanggil tiap frame.
 */
export const TAU = Math.PI * 2;

/** Bayer 4x4, fasenya sama dengan tekstur di Figma. */
export const BAYER = Float32Array.of(15, 7, 13, 5, 3, 11, 1, 9, 12, 4, 14, 6, 0, 8, 2, 10).map((v) => (v + 0.5) / 16);

/** Gradien bar hasil ukur dari Figma: naik searah tumbuh, miring, satu gelombang. */
const WAVE = { base: 0.18, along: 0.86, skew: -0.22, amp: 0.065, kc: 1.3, ka: -0.6, phase: 0 };
export type Wave = Partial<typeof WAVE>;

/** a posisi searah tumbuh 0..1, c posisi melintang 0..1, d jarak tempuh gelombang (sel). */
type Spot = { a: number; c: number; d: number };
type Probe = (x: number, y: number, o: Spot) => boolean;

export type Shape =
  /** start = bagian awal yang tertutup bar lain (0..1); gradasinya baru mulai di situ. */
  | { type: "bar"; dir?: "right" | "up" | "down"; start?: number }
  /** Juring donut, sudutnya dalam putaran. Tepinya dirapikan mask CSS. */
  | { type: "arc"; from: number; to: number; inner: number }
  | { type: "disc" }
  /** Kotak ke `from` sampai sebelum `to`, diisi kolom demi kolom setinggi `down`. */
  | { type: "units"; down: number; from: number; to: number }
  /** Kolom-kolom tipis berjajar, tingginya masing-masing (0..1). */
  | { type: "stacks"; heights: number[] }
  | { type: "mist" };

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

    case "arc": {
      const { from, to, inner } = shape;
      const R = cols / 2;
      const mid = ((inner + 1) / 2) * R;
      return (x, y, o) => {
        const dx = x + 0.5 - R;
        const dy = y + 0.5 - rows / 2;
        const r = Math.hypot(dx, dy);
        if (r > R + 1) return false; // pusatnya ikut diisi: saat masuk, donut mulai sebagai pie utuh
        const slack = 1.5 / (TAU * Math.max(r, 1)); // lebih satu sel di kedua sisi
        let turn = (((Math.atan2(dx, -dy) / TAU - from) % 1) + 1) % 1;
        if (turn > to - from + slack) {
          if (turn < 1 - slack) return false;
          turn = 0;
        }
        o.a = Math.min(1, turn / (to - from));
        o.c = Math.min(1, 1 - (r / R - inner) / (1 - inner));
        o.d = turn * TAU * mid;
        return true;
      };
    }

    /* Gelombangnya keluar dari pusat. */
    case "disc":
      return (x, y, o) => {
        const dx = (2 * x + 1) / cols - 1;
        const dy = (2 * y + 1) / rows - 1;
        o.a = Math.min(1, Math.max(0, 0.5 + (dx + dy) / 2.83));
        o.c = 0.5;
        o.d = Math.hypot(dx, dy) * (cols / 2);
        return true;
      };

    case "units": {
      const { down, from, to } = shape;
      const pitch = Math.max(2, Math.floor(rows / down));
      const left = Math.floor(from / down) * pitch;
      const wide = Math.ceil(to / down) * pitch - left;
      return (x, y, o) => {
        if (x % pitch === pitch - 1 || y % pitch === pitch - 1) return false; // celah satu sel
        const row = Math.floor(y / pitch);
        const i = Math.floor(x / pitch) * down + row;
        if (row >= down || i < from || i >= to) return false;
        // bidangnya tinggi, jadi muka gelombang yang lurus langsung kelihatan: dibengkokkan, dan bengkoknya berubah sepanjang jalan
        const bend = 17 * Math.sin(TAU * (y / 88 + x / 260)) + 8 * Math.sin(TAU * (y / 41 - x / 170));
        o.a = Math.min(1, Math.max(0, (x - left + bend) / wide));
        o.c = (row + 0.5) / down;
        o.d = x - 0.35 * y + 1.5 * bend;
        return true;
      };
    }

    case "stacks": {
      const { heights } = shape;
      const pitch = Math.max(2, Math.floor(cols / heights.length));
      return (x, y, o) => {
        const i = Math.floor(x / pitch);
        const tall = Math.max(1, Math.round((heights[i] ?? 0) * rows));
        const up = rows - 1 - y;
        if (i >= heights.length || x % pitch === pitch - 1 || up >= tall) return false; // celah satu sel
        o.a = up / rows;
        o.c = 0.5;
        o.d = up - 0.5 * x;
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
  return { cols, rows, top, full: n === size, index: index.subarray(0, n), base: base.subarray(0, n), crest: crest.subarray(0, n) };
}

/** Hex (juga yang dipendekkan jadi "#fff" oleh peringkas CSS) atau "transparent" -> piksel RGBA 32-bit. */
export const pack = (ramp: string[]) =>
  Uint32Array.from(ramp, (hex) => {
    if (hex === "transparent") return 0;
    const n = parseInt(hex.length === 4 ? hex.slice(1).replace(/./g, "$&$&") : hex.slice(1), 16);
    return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
  });

const LIFT = 2.5; // cukup untuk menutup gradien yang curam sekalipun
const swell = new Int16Array(256);
let swellHeight = -1; // tabel gelombang cuma dihitung ulang kalau tingginya berubah

/** Tabel gelombang, tetap dipakai selama tingginya sama. */
export function swellTo(height: number) {
  if (height !== swellHeight) {
    swellHeight = height;
    for (let i = 0; i < 256; i++) swell[i] = Math.sin((i / 256) * TAU) * height;
  }
  return swell;
}

const tables = new WeakMap<Uint32Array, Uint32Array>();
/** Warna untuk tingkat -128..127, dicari dengan `tingkat & 255`. Di luar ramp ikut warna ujungnya, jadi tidak perlu dijepit tiap piksel. */
export function shades(colors: Uint32Array) {
  let table = tables.get(colors);
  if (!table) tables.set(colors, (table = Uint32Array.from({ length: 256 }, (_, i) => colors[i < 128 ? Math.min(i, colors.length - 1) : 0])));
  return table;
}

/**
 * Tulis piksel ke `out` (sepanjang cols × rows). travel 0..1 = posisi gelombang, gain = tingginya.
 * lift menggeser semua sel di ramp: -1 = semuanya warna pertama, 0 = apa adanya.
 */
export function render({ index, base, crest, top, full }: Compiled, out: Uint32Array, colors: Uint32Array, travel = 0, gain = 0, lift = 0) {
  const offset = Math.round(lift * LIFT * top * 256);
  const shift = Math.floor(travel * 256);
  const wave = swellTo(gain * top * 256);
  const color = shades(colors);
  const n = base.length;
  if (full) for (let i = 0; i < n; i++) out[i] = color[((base[i] + offset + wave[(crest[i] - shift) & 255]) >> 8) & 255];
  else for (let i = 0; i < n; i++) out[index[i]] = color[((base[i] + offset + wave[(crest[i] - shift) & 255]) >> 8) & 255];
}

const smooth = (v: number) => { const k = Math.min(1, Math.max(0, v)); return k * k * (3 - 2 * k); };
const FADE = 44; // sel, tebal tepi atas dan bawah cetakan yang larut ke kertas

/**
 * Cetak ulang sebuah gambar dengan dither. dark: gelapnya tiap sel; 0 jadi colors[0], 1 jadi warna terakhir.
 * end: baris tempat gambarnya habis. clear: tengahnya kosong untuk teks.
 */
export function print(out: Uint32Array, colors: Uint32Array, dark: ArrayLike<number>, { cols, end = Infinity, clear = false }: { cols: number; end?: number; clear?: boolean }) {
  const rows = out.length / cols;
  const last = Math.min(rows, end);
  const top = colors.length - 1;
  for (let y = 0; y < rows; y++) {
    const edge = smooth(Math.min(y + 0.5, last - y - 0.5) / Math.min(FADE, last / 2));
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const side = clear ? smooth((Math.abs((2 * x + 1) / cols - 1) - 0.25) / 0.5) : 1;
      const ink = Math.min(1, Math.max(0, dark[i])) * edge * side;
      out[i] = colors[Math.min(top, Math.floor(ink * top + BAYER[((y & 3) << 2) | (x & 3)]))];
    }
  }
}
