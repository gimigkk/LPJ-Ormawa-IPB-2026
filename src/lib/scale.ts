/** Skala, garis bantu, giliran, dan kecepatan. Murni, tanpa DOM. */
export const sum = (list: number[]) => list.reduce((s, v) => s + v, 0);
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Garis bantu di angka bulat yang mencakup 0..hi. */
export function niceTicks(hi: number, count = 4): number[] {
  const raw = (hi || 1) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((s) => s * mag >= raw * 0.999) ?? 10) * mag;
  return Array.from({ length: Math.ceil(hi / step - 1e-9) + 1 }, (_, i) => +(i * step).toPrecision(12));
}

const SPEED = { min: 10, max: 120 }; // px per detik

/** Makin besar nilai, makin cepat gelombangnya: terkecil = min, terbesar = max. */
export function pacer(values: number[]) {
  const size = values.filter((v) => v > 0);
  const [lo, hi] = [Math.min(...size), Math.max(...size)];
  return (v: number) => {
    if (v <= 0 || !size.length) return 0;
    return hi === lo ? SPEED.max : SPEED.min + (SPEED.max - SPEED.min) * clamp((v - lo) / (hi - lo));
  };
}

const TURN = { step: 70, total: 350 }; // ms

/** Baris masuk bergiliran, tapi totalnya dibatasi supaya daftar panjang tidak lama. */
export const wait = (i: number, n: number) => Math.round(i * Math.min(TURN.step, TURN.total / Math.max(1, n - 1)));
