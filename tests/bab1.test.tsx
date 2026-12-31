import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, expect, test, vi } from "vitest";
import * as D from "@/chapters/bab1/data";
import { sum } from "@/lib/scale";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

let html = "";
beforeAll(async () => {
  const { default: bab1 } = await import("@/chapters/bab1");
  html = renderToStaticMarkup(<bab1.Page lang="id" />);
});

test("angka saling cocok antar-gambar", () => {
  expect(sum(D.klaster.map((d) => d.total))).toBe(D.TERDAFTAR);
  expect(sum(D.klaster.map((d) => d.lapor))).toBe(D.PELAPOR);
  expect(sum(D.kepengurusan.map((d) => d.posisi))).toBe(D.POSISI);
  expect(sum(D.kepengurusan.map((d) => d.n))).toBe(D.PELAPOR);
  expect(sum(D.lintas.map((d) => d.n))).toBe(69);
  expect(sum(D.lintas.map((d) => d.of))).toBe(D.PELAPOR);
  expect(sum(D.bidang.map((d) => d.ukm + d.komunitas))).toBe(27);
  expect(sum(D.perubahan.map((d) => d.delta))).toBe(D.TERDAFTAR - D.tahun[1].total);
  for (const d of D.klaster) if (d.prev) expect(D.perubahan.find((p) => p.name === d.name)?.delta, d.name).toBe(d.total - d.prev);
  expect(Math.abs(D.POSISI / D.PELAPOR - D.semua.rata)).toBeLessThan(0.06);
  const n = (name: string) => D.kepengurusan.find((k) => k.name === name)!.n;
  expect((sum(D.bidang.map((d) => d.ukm)) / n("UKM")) * 100).toBeCloseTo(58.3, 1);
  expect((sum(D.bidang.map((d) => d.komunitas)) / n("Komunitas")) * 100).toBeCloseTo(31.6, 1);
  for (const d of D.kepengurusan) expect(Math.abs(d.posisi / d.n - d.rata), d.name).toBeLessThan(0.06);
});

test("semua Gambar, Panel, dan subbab ada, dan tidak ada id kembar", () => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  expect(new Set(ids).size).toBe(ids.length);
  const want = [...[1, 2, 3, 4, 5].map((n) => `gambar-${n}`), ...Array.from({ length: 12 }, (_, i) => `panel-${i + 1}`), ...[1, 2, 3, 4, 5, 6].map((n) => `1-${n}`)];
  expect(ids).toEqual(expect.arrayContaining(want));
});

test("tiap rujukan di teks menuju bagian yang ada", () => {
  const refs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  expect(refs.length).toBeGreaterThan(20);
  for (const ref of refs) expect(html, ref).toContain(` id="${ref}"`);
});

test("angka dan naskah ada di HTML tanpa JavaScript, tanpa sisa tanda tebal", () => {
  for (const text of ["10.928", "78,0%", "+25,9%", "6.478", "18 belum melapor", "Fakultas Kedokteran dan Gizi"]) expect(html).toContain(text);
  expect(html).not.toMatch(/\*\*|undefined|NaN/);
});
