/**
 * Bukit halus berlapis: tiap lapis terang di punggungnya, lalu meredup ke bawah. Latar kartu, panel, dan footer.
 * Murni, tanpa DOM. lay() menata bukitnya. Yang diam ditata sekali, lalu render() milik engine yang melukis;
 * yang berjalan (`drift`) ditata dan dilukis sekaligus di tiap gambar.
 */
import { BAYER, render, shades, swellTo, TAU } from "./engine";

export type Hills = { type: "hills"; /** 0..1, susunan bukitnya */ seed?: number; /** laju bukit; 0 = cuma kilaunya yang jalan */ drift?: number };

/** Depan ke belakang. Tinggi terhadap latarnya; rapat dan laju dalam gelombang (yang depan paling cepat). */
const FOLDS = [
  { high: 0.86, swing: 0.2, dense: 0.31, phase: 0.3, light: 0.7, pace: 0.04 },
  { high: 0.5, swing: 0.3, dense: 0.23, phase: 0.72, light: 0.9, pace: -0.026 },
  { high: 0.1, swing: 0.34, dense: 0.17, phase: 0.1, light: 1, pace: 0.017 },
];
const GRAIN = 0.6; // lebar peralihan antarwarna
const SOFT = 0.5; // seberapa jauh terangnya turun dari punggung

/** `time` detik; travel 0..1 posisi kilau, gain tingginya; entered 0..1: bukitnya naik dari bawah. */
export type Moment = { time: number; travel: number; gain: number; entered: number };

/** `wavelength` jarak antarkilau, dalam sel. */
export function hills({ cols, rows, levels, wavelength, seed = 0, drift = 0 }: { cols: number; rows: number; levels: number; wavelength: number; seed?: number; drift?: number }) {
  const top = levels - 1;
  const size = cols * rows;
  const light = Float32Array.from({ length: cols }, (_, x) => 256 * top * (0.1 + 0.9 * (x / cols) ** 1.3)); // cahayanya dari kanan
  const grain = BAYER.map((b) => (top * GRAIN * (b - 0.5) + 0.5) * 256);
  const dim = Math.exp(-1 / (rows * SOFT));
  const step = 281.6 / wavelength;

  /** Satu ruas kolom yang warnanya menyambung: dari `at`, ke bawah. */
  type Fill = (x: number, from: number, below: number, glow: number, turn: number, fade: number) => void;

  /** `time` detik; sink = seberapa dalam bukitnya masih terbenam. */
  function lay(time: number, sink: number, fill: Fill) {
    for (let x = 0; x < cols; x++) {
      const u = (x - cols) / (rows / 2); // dihitung dari kanan, supaya bukitnya sama di lebar berapa pun
      let below = rows;
      for (let i = 0; i <= FOLDS.length; i++) {
        const f = FOLDS[i]; // sesudah yang terakhir: langit
        const ridge = f ? rows * (f.high + f.swing * Math.sin(TAU * (f.dense * u + f.phase + seed - f.pace * drift * time)) + sink * (0.9 - 0.2 * i)) : 0;
        const from = f ? Math.min(below, Math.max(0, Math.floor(ridge) + 1)) : 0;
        if (from < below) {
          const glow = light[x] * (f ? f.light * Math.exp((ridge - from) / (rows * SOFT)) : 0.1);
          const turn = ((0.6 * x + 1.1 * (from - ridge) + 40 * (f ? i : -1)) / wavelength) * 256; // kilaunya mengikuti punggung bukit
          fill(x, from, below, glow, turn, f ? dim : 1);
        }
        below = from;
      }
    }
  }

  if (!drift) {
    const laid = { cols, rows, top, full: true, index: new Uint32Array(0), base: new Int16Array(size), crest: new Uint8Array(size) };
    lay(0, 0, (x, from, below, glow, turn, fade) => {
      for (let y = from, at = from * cols + x; y < below; y++, at += cols) {
        laid.base[at] = glow + grain[((y & 3) << 2) | (x & 3)];
        laid.crest[at] = turn;
        glow *= fade;
        turn += step;
      }
    });
    return (out: Uint32Array, colors: Uint32Array, { travel, gain }: Moment) => render(laid, out, colors, travel, gain);
  }

  return (out: Uint32Array, colors: Uint32Array, { time, travel, gain, entered }: Moment) => {
    const wave = swellTo(gain * top * 256);
    const color = shades(colors);
    const shift = Math.floor(travel * 256);
    lay(time, (1 - entered) ** 3, (x, from, below, glow, turn, fade) => {
      for (let y = from, at = from * cols + x; y < below; y++, at += cols) {
        out[at] = color[(((glow + grain[((y & 3) << 2) | (x & 3)]) | 0) + wave[((turn | 0) - shift) & 255] >> 8) & 255];
        glow *= fade;
        turn += step;
      }
    });
  };
}
