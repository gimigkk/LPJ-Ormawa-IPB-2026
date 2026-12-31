/**
 * Bukit halus berlapis: tiap lapis terang di punggungnya, lalu meredup ke bawah. Latar kartu, panel, dan footer.
 * Murni, tanpa DOM. lay() menata bukitnya, lalu render() milik engine yang melukis. Bukit yang diam ditata sekali saja;
 * yang berjalan (`drift`) ditata ulang tiap gambar.
 */
import { BAYER, render, TAU } from "./engine";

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
  const laid = { cols, rows, top, index: new Uint32Array(size), base: new Int16Array(size), crest: new Uint8Array(size) };
  for (let i = 0; i < size; i++) laid.index[i] = i; // terisi penuh
  const light = Float32Array.from({ length: cols }, (_, x) => 0.1 + 0.9 * (x / cols) ** 1.3); // cahayanya dari kanan
  const grain = BAYER.map((b) => (top * GRAIN * (b - 0.5) + 0.5) * 256);
  const dim = Math.exp(-1 / (rows * SOFT));

  /** `time` detik; sink = seberapa dalam bukitnya masih terbenam. */
  function lay(time: number, sink: number) {
    const { base, crest } = laid;
    for (let x = 0; x < cols; x++) {
      const u = (x - cols) / (rows / 2); // dihitung dari kanan, supaya bukitnya sama di lebar berapa pun
      let below = rows;
      for (let i = 0; i <= FOLDS.length; i++) {
        const f = FOLDS[i]; // sesudah yang terakhir: langit
        const ridge = f ? rows * (f.high + f.swing * Math.sin(TAU * (f.dense * u + f.phase + seed - f.pace * drift * time)) + sink * (0.9 - 0.2 * i)) : 0;
        const from = f ? Math.min(below, Math.max(0, Math.floor(ridge) + 1)) : 0;
        const fade = f ? dim : 1;
        let glow = 256 * top * light[x] * (f ? f.light * Math.exp((ridge - from) / (rows * SOFT)) : 0.1);
        let turn = ((0.6 * x + 1.1 * (from - ridge) + 40 * (f ? i : -1)) / wavelength) * 256; // kilaunya mengikuti punggung bukit
        for (let y = from, at = from * cols + x; y < below; y++, at += cols) {
          base[at] = glow + grain[((y & 3) << 2) | (x & 3)];
          crest[at] = turn;
          glow *= fade;
          turn += 281.6 / wavelength;
        }
        below = from;
      }
    }
  }

  let done = ""; // tatanan terakhir
  return (out: Uint32Array, colors: Uint32Array, { time, travel, gain, entered }: Moment) => {
    const now = drift ? `${time} ${entered}` : "diam";
    if (now !== done) lay(time, drift ? (1 - entered) ** 3 : 0);
    done = now;
    render(laid, out, colors, travel, gain);
  };
}
