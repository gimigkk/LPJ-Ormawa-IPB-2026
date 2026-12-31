import { expect, test } from "vitest";
import { compile, pack, render, type Shape } from "@/dither/engine";

const colors = ["#dbeafe", "#5ba0e8", "#0066cc", "#0a3a82", "#071770"];
const draw = (shape: Shape, travel = 0, gain = 0, cols = 80, rows = 40) => {
  const tex = compile({ cols, rows, shape, levels: colors.length });
  const out = new Uint32Array(cols * rows);
  render(tex, out, pack(colors), travel, gain);
  return { tex, out };
};
const share = (out: Uint32Array, hex: string) => out.filter((v) => v === pack([hex])[0]).length / out.length;

test("bar mengisi semua sel dan cuma memakai warna ramp", () => {
  const { tex, out } = draw({ type: "bar" });
  expect(tex.index.length).toBe(80 * 40);
  expect(new Set(out).isSubsetOf(new Set(pack(colors)))).toBe(true);
});

test("bar makin tua ke ujungnya, ke kanan maupun ke atas", () => {
  const right = draw({ type: "bar" }).out;
  const col = (from: number, to: number) => right.filter((_, i) => i % 80 >= from && i % 80 < to);
  expect(share(col(60, 80), colors[4])).toBeGreaterThan(share(col(0, 20), colors[4]));
  const up = draw({ type: "bar", dir: "up" }).out;
  expect(share(up.slice(0, 800), colors[4])).toBeGreaterThan(share(up.slice(-800), colors[4]));
});

test("gelombang mengubah gambar, dan kembali sama setelah satu putaran", () => {
  const still = draw({ type: "bar" }).out;
  expect(draw({ type: "bar" }, 0.3, 0.13).out).not.toEqual(still);
  expect(draw({ type: "bar" }, 1, 0.13).out).toEqual(draw({ type: "bar" }, 0, 0.13).out);
});

test("latar yang memudar menyisakan sel kosong; lipatan mengisi penuh", () => {
  for (const type of ["mist", "cloud", "crumble"] as const) {
    const { tex } = draw({ type });
    expect(tex.index.length, type).toBeGreaterThan(0);
    expect(tex.index.length, type).toBeLessThan(80 * 40);
  }
  expect(draw({ type: "dune", seed: 0.3 }).tex.index.length).toBe(80 * 40);
});

test("warna dikemas RGBA dan transparent jadi kosong", () => {
  const bytes = new Uint8Array(pack(["#0066cc", "transparent"]).buffer);
  expect([...bytes]).toEqual([0x00, 0x66, 0xcc, 0xff, 0, 0, 0, 0]);
});
