import { pacer } from "@/lib/scale";

export type ScatterDot = { name: string; x: number; y: number };
export type Axis = { label: string; ticks: number[]; domain: [number, number]; format: (v: number) => string };

/** Posisi titik dan garis bantu dalam persen 0..100, dari kiri dan dari bawah. */
export function layoutScatter<D extends ScatterDot>(data: D[], x: Axis, y: Axis) {
  const on = ({ domain: [lo, hi] }: Axis) => (v: number) => ((v - lo) / (hi - lo)) * 100;
  const [px, py] = [on(x), on(y)];
  const speed = pacer(data.map((d) => d.y));
  return {
    dots: data.map((d) => ({ d, x: px(d.x), y: py(d.y), speed: speed(d.y) })),
    ticksX: x.ticks.map((v) => ({ at: px(v), text: x.format(v) })),
    ticksY: y.ticks.map((v) => ({ at: py(v), text: y.format(v) })),
  };
}
