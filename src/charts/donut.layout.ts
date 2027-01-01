import { pacer, sum } from "@/lib/scale";

/** note = arti kelompoknya, kecil di bawah namanya. */
export type Slice = { name: string; value: number; tone: string; note?: string };

const GAP = 0.0035; // putaran, sekitar 2px di tepi luar
const STEP = 1 / 90; // 4 derajat per titik; lengkungnya meleset kurang dari 0,1px

/** Juring sebagai clip-path, jadi yang bisa disentuh persis yang kelihatan. */
export function sector(from: number, to: number) {
  const [a, b] = [from + GAP / 2, to - GAP / 2];
  const n = Math.max(1, Math.ceil((b - a) / STEP));
  const rim = Array.from({ length: n + 1 }, (_, i) => {
    const t = (a + ((b - a) * i) / n) * Math.PI * 2;
    return `${(50 + 50 * Math.sin(t)).toFixed(2)}% ${(50 - 50 * Math.cos(t)).toFixed(2)}%`;
  });
  return `polygon(50% 50%,${rim.join()})`;
}

export function layoutDonut(data: Slice[]) {
  const total = sum(data.map((d) => d.value));
  const speed = pacer(data.map((d) => d.value));
  let at = 0;
  return data.map((d) => ({ ...d, share: d.value / total, from: at, to: (at += d.value / total), speed: speed(d.value) }));
}
