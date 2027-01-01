import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import bab1 from "@/chapters/bab1";
import * as Bab1 from "@/chapters/bab1/data";
import bab2 from "@/chapters/bab2";
import * as Bab2 from "@/chapters/bab2/data";
import * as Bab3 from "@/chapters/bab3/data";
import bab4 from "@/chapters/bab4";
import * as D from "@/chapters/bab4/data";
import { sum } from "@/lib/scale";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

const jawaban = sum(D.JAWABAN);
const persen = (n: number, of: number) => Math.round((n / of) * 1000) / 10;

test("jawaban kendala saling cocok antara Panel 40, Gambar 22, dan Gambar 23", () => {
  expect(D.PELAPOR).toBe(Bab1.PELAPOR);
  expect(jawaban + D.kendala.kosong).toBe(D.PELAPOR);
  expect(D.kendala.internal + D.kendala.lain).toBe(jawaban);
  expect(persen(D.kendala.internal, jawaban)).toBe(74.8);
  for (const d of D.tema) d.klaster.forEach((n, k) => expect(n, d.id).toBeLessThanOrEqual(D.JAWABAN[k]));
  /* tema teratas di tiap klaster, seperti di naskah 4.1 */
  const share = (id: string, k: number) => persen(D.tema.find((d) => d.id === id)!.klaster[k], D.JAWABAN[k]);
  expect(D.KLASTER.map((_, k) => share("regulasi", k))).toEqual([30.4, 8.8, 23.5, 0, 33.3, 33.3]);
  expect([share("partisipasi", 0), share("partisipasi", 3), share("komitmen", 1), share("koordinasi", 2)]).toEqual([52.2, 57.1, 64.7, 64.7]);
});

test("pendanaan dan indikator sama dengan Bab 1 sampai 3", () => {
  for (const d of D.pendanaan) {
    const program = Bab2.programOf(d.id);
    expect([d.n, d.rencana, d.realisasi], d.id).toEqual([program.n, program.rencana, program.realisasi]);
    expect(d.tanpa, d.id).toBe(Bab2.dana.find((k) => k.id === d.id)!.tanpa);
  }
  expect(sum(D.pendanaan.map((d) => d.tanpa))).toBe(D.nonBpptn.tanpa);

  const nilai = Object.fromEntries(D.indikator.map((d) => [d.id, d.nilai]));
  D.PEMBANDING.forEach((id, i) => {
    const dana = D.pendanaan.find((d) => d.id === id)!;
    const klaster = Bab1.klaster.find((d) => d.id === id)!;
    const kerja = Bab3.frekuensi.find((d) => d.id === id)!;
    expect(nilai.cakupan[i], id).toBe(persen(klaster.lapor, klaster.total));
    expect(nilai.realisasi[i], id).toBe(persen(dana.realisasi, dana.rencana));
    expect(nilai.bpptn[i], id).toBe(persen(dana.n - dana.tanpa, dana.n));
    expect(nilai.kolaborasi[i], id).toBe(persen(kerja.sering, dana.n));
    expect(nilai.fakultas[i], id).toBe(D.faktor.find((d) => d.id === "fakultas")!.klaster[D.KLASTER.indexOf(id)]);
  });
});

test("klaim di judul cocok dengan datanya", () => {
  const terendah = D.indikator.map((d) => D.PEMBANDING[([...d.nilai] as number[]).indexOf(Math.min(...d.nilai))]);
  expect(terendah.filter((id) => id === "OMDA")).toHaveLength(7);
  expect(terendah.at(-1)).toBe("Wilayah");
  const rendah = D.faktor.flatMap((d) => d.klaster.flatMap((v, k) => (v < D.BATAS ? [D.KLASTER[k]] : [])));
  expect([rendah.length, rendah.filter((id) => id === "OMDA").length]).toEqual([9, 5]);
  expect(D.faktor.map((d) => d.skor)).toEqual([...D.faktor.map((d) => d.skor)].sort((a, b) => b - a));
});

test("layanan dan komunikasi dihitung dari semua pelapor", () => {
  for (const rows of [D.kepuasan, D.komunikasi]) expect(sum(rows.map((d) => d.n))).toBe(D.PELAPOR);
  for (const d of D.layanan) expect(d.puas + d.netral + d.kurang, d.id).toBe(D.PELAPOR);
  const rata = sum(D.komunikasi.map((d) => d.n * d.skor)) / D.PELAPOR;
  expect(Math.abs(rata - D.indeks.skor)).toBeLessThan(0.02);
});

test("angka agenda yang dari bab lain sama dengan gambar asalnya", () => {
  const { dampak, mudah } = Bab3.pilihan.find((d) => d.id === "swasta")!;
  expect(D.SWASTA).toEqual({ dampak: persen(dampak, D.PELAPOR), mudah: persen(mudah, D.PELAPOR) });
  expect(D.REALISASI).toBe(persen(sum(D.pendanaan.map((d) => d.realisasi)), sum(D.pendanaan.map((d) => d.rencana))));
  /* yang dikutip kalimatnya: seluruh OMDA tanpa BPPTN, dan skor layanannya yang terendah */
  const omda = D.pendanaan.find((d) => d.id === "OMDA")!;
  expect(omda.tanpa).toBe(omda.n);
  expect(Math.min(...D.aspek.map((d) => d.skor))).toBe(D.aspek.find((d) => d.id === "OMDA")!.skor);
});

const html = renderToStaticMarkup(<bab4.Page lang="id" />);

test("warnanya cuma dua arti: yang dibahas berwarna utama, sisanya abu-abu", () => {
  expect(html).not.toMatch(/--accent|data-hi/);
});

test("semua Gambar, Panel, dan subbab ada, dan tidak ada id kembar", () => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  expect(new Set(ids).size).toBe(ids.length);
  const range = (from: number, to: number, name: string) => Array.from({ length: to - from + 1 }, (_, i) => `${name}-${from + i}`);
  expect(ids).toEqual(expect.arrayContaining([...range(22, 28, "gambar"), ...range(40, 46, "panel"), ...range(1, 5, "4")]));
});

test("tiap rujukan di teks menuju bagian yang ada, termasuk yang ke Bab 1 dan 2", () => {
  const refs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  expect(refs.length).toBeGreaterThan(12);
  for (const ref of refs) expect(html, ref).toContain(` id="${ref}"`);

  for (const [slug, { Page }] of [["lanskap", bab1], ["kinerja", bab2]] as const) {
    const there = renderToStaticMarkup(<Page lang="id" />);
    const across = [...html.matchAll(new RegExp(`href="/${slug}#([^"]+)"`, "g"))].map((m) => m[1]);
    expect(across.length, slug).toBeGreaterThan(0);
    for (const ref of across) expect(there, ref).toContain(` id="${ref}"`);
  }
});

test("angka dan naskah ada di HTML tanpa JavaScript, tanpa sisa tanda tebal atau tautan", () => {
  for (const text of ["74,8%", "4,57/5", "3,62/5", "73 dari 143 jawaban", "Disebut 73 dan 69 kali dalam 143 jawaban", "3,2 tema", "naik 0,11", "78,5%", "100,0%", "66,7%", "37,2%", "48 kritik", "ρ = 0,58", "47,1%", "7/8", "2,87", "4,00", "2,88", "3,59", "35,3%", "9,0%", "50,0%", "47,9%", "92,4%", "83 dari 156 Ormawa"])
    expect(html.replaceAll("\u00a0", " "), text).toContain(text);
  expect(html).not.toMatch(/\*\*|\]\(|undefined|NaN/);
});
