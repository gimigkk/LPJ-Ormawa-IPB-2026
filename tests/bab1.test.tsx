import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import bab1 from "@/chapters/bab1";
import * as D from "@/chapters/bab1/data";
import type { Lang } from "@/lib/i18n";
import { sum } from "@/lib/scale";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

test("angka saling cocok antar-gambar", () => {
  expect(sum(D.klaster.map((d) => d.total))).toBe(D.TERDAFTAR);
  expect(sum(D.klaster.map((d) => d.lapor))).toBe(D.PELAPOR);
  expect(sum(D.kepengurusan.map((d) => d.posisi))).toBe(D.POSISI);
  expect(sum(D.kepengurusan.map((d) => d.n))).toBe(D.PELAPOR);
  expect(sum(D.lintas.map((d) => d.n))).toBe(69);
  expect(sum(D.lintas.map((d) => d.of))).toBe(D.PELAPOR);
  expect(sum(D.bidang.map((d) => d.ukm + d.komunitas))).toBe(27);
  expect(sum(D.perubahan.map((d) => d.delta))).toBe(D.TERDAFTAR - D.tahun[1].total);
  for (const d of D.klaster) if (d.prev) expect(D.perubahan.find((p) => p.id === d.id)?.delta, d.id).toBe(d.total - d.prev);
  expect(Math.abs(D.POSISI / D.PELAPOR - D.semua.rata)).toBeLessThan(0.06);
  const n = (id: string) => D.kepengurusan.find((k) => k.id === id)!.n;
  expect((sum(D.bidang.map((d) => d.ukm)) / n("UKM")) * 100).toBeCloseTo(58.3, 1);
  expect((sum(D.bidang.map((d) => d.komunitas)) / n("Komunitas")) * 100).toBeCloseTo(31.6, 1);
  for (const d of D.kepengurusan) expect(Math.abs(d.posisi / d.n - d.rata), d.id).toBeLessThan(0.06);
});

const render = (lang: Lang) => renderToStaticMarkup(<bab1.Page lang={lang} />);

describe.each([
  { lang: "id", figure: "gambar", words: ["10.928", "78,0%", "+25,9%", "6.478", "18 belum melapor", "Fakultas Kedokteran dan Gizi"] },
  { lang: "en", figure: "figure", words: ["10,928", "78.0%", "+25.9%", "6,478", "18 yet to report", "Faculty of Medicine and Nutrition"] },
] as const)("halaman $lang", ({ lang, figure, words }) => {
  const html = render(lang);

  test("semua Gambar, Panel, dan subbab ada, dan tidak ada id kembar", () => {
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    expect(new Set(ids).size).toBe(ids.length);
    const want = [...[1, 2, 3, 4, 5].map((n) => `${figure}-${n}`), ...Array.from({ length: 12 }, (_, i) => `panel-${i + 1}`), ...[1, 2, 3, 4, 5, 6].map((n) => `1-${n}`)];
    expect(ids).toEqual(expect.arrayContaining(want));
  });

  test("tiap rujukan di teks menuju bagian yang ada", () => {
    const refs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThan(20);
    for (const ref of refs) expect(html, ref).toContain(` id="${ref}"`);
  });

  test("angka dan naskah ada di HTML tanpa JavaScript, tanpa sisa tanda tebal", () => {
    for (const text of words) expect(html).toContain(text);
    expect(html).not.toMatch(/\*\*|undefined|NaN/);
  });
});

test("susunan elemennya sama di kedua bahasa, supaya ganti bahasa mendarat di paragraf yang sama", () => {
  const parts = (html: string) => [...html.matchAll(/<(h1|h2|h3|p|figure|article)[ >]/g)].map((m) => m[1]);
  expect(parts(render("en"))).toEqual(parts(render("id")));
});
