import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { chapters, published } from "@/chapters";
import bab1en from "@/chapters/bab1/text.en";
import bab1id from "@/chapters/bab1/text.id";
import bab2en from "@/chapters/bab2/text.en";
import bab2id from "@/chapters/bab2/text.id";
import bab3en from "@/chapters/bab3/text.en";
import bab3id from "@/chapters/bab3/text.id";
import bab4en from "@/chapters/bab4/text.en";
import bab4id from "@/chapters/bab4/text.id";
import bab5en from "@/chapters/bab5/text.en";
import bab5id from "@/chapters/bab5/text.id";
import { ChapterView } from "@/views/ChapterView";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

/** Tambahkan bab lain di sini begitu punya text.en.ts. */
const pairs = [{ bab: "bab1", id: bab1id, en: bab1en }, { bab: "bab2", id: bab2id, en: bab2en }, { bab: "bab3", id: bab3id, en: bab3en }, { bab: "bab4", id: bab4id, en: bab4en }, { bab: "bab5", id: bab5id, en: bab5en }];

/** Semua kalimat satu naskah: "jumlah.body.0" -> isinya. Teks yang berupa fungsi diambil kodenya. */
function lines(node: unknown, at = ""): [string, string][] {
  if (typeof node === "string") return [[at, node]];
  if (typeof node === "function") return [[at, String(node).replace(/\s+/g, " ")]];
  return Object.entries(node as object).flatMap(([key, value]) => lines(value, at ? `${at}.${key}` : key));
}

/** Angka di satu kalimat, tanpa peduli gaya bahasanya: 10.928 = 10,928 dan 78,0% = 78.0%. */
const numbers = (text: string, lang: "id" | "en") =>
  [...text.matchAll(/(?<![A-Za-z\d])(?:\d[\d.,]*\d|\d|[IVX]+\b)/g)]
    .map(([n]) => (lang === "id" ? n.replace(/^(\d{1,3})\.(\d{3})$/, "$1$2").replace(",", ".") : n.replace(/,(?=\d{3})/g, "")))
    .sort();

/** Judul dan label buku edisi Inggris yang angkanya beda dari yang Indonesia. */
const own: Record<string, string[]> = {
  "bab2 skala.figure8.title": ["2026"], "bab2 sdg.figure.title": ["17"], "bab2 biaya.heading1": ["4"],
  "bab2 sdg.names.lingkungan": ["5"], "bab2 sdg.names.lain": ["5"], "bab4 kesenjangan.figure.title": ["1", "5"], "bab4 kesenjangan.figure.note": ["4.0", "4.0"], // skalanya pindah ke judul
};

describe.each(pairs)("terjemahan $bab", ({ bab, id, en }) => {
  const [from, to] = [lines(id), new Map(lines(en))];

  /*
   * Berkas .snap memuat naskah Indonesia yang terakhir diterjemahkan. Kalau tes ini gagal, yang tampil adalah kalimat yang
   * berubah sejak itu: perbarui text.en.ts, lalu `npm run diterjemahkan` untuk menandainya beres.
   */
  test("tidak ketinggalan dari naskah Indonesianya", async () => {
    await expect(from.map(([at, text]) => `${at}\n  ${text}`).join("\n")).toMatchFileSnapshot(`./terjemahan/${bab}.snap`);
  });

  test("angkanya sama dengan naskah Indonesia", () => {
    for (const [at, text] of from.filter(([, text]) => text)) { // yang sengaja kosong tidak perlu diterjemahkan
      const translated = to.get(at);
      expect(translated, at).toBeTruthy();
      expect(numbers(translated!, "en"), at).toEqual(own[`${bab} ${at}`] ?? numbers(text, "id"));
      expect(translated!.split("**").length % 2, at).toBe(1); // yang ditebalkan boleh beda (ikut buku edisi Inggris), asal tandanya berpasangan
    }
  });
});

test("tidak ada panah, titik pemisah, atau tanda pisah panjang: tulis sebagai kalimat", () => {
  for (const lang of ["id", "en"] as const)
    for (const chapter of chapters.filter((c) => published(c, lang)))
      expect(renderToStaticMarkup(<ChapterView lang={lang} chapter={chapter} />).match(/.{0,30}[→←·•—].{0,30}/g), `${chapter.slug[lang]}`).toBeNull();
});

test("tidak ada sisa bahasa Indonesia di halaman Inggris", () => {
  for (const chapter of chapters.filter((c) => published(c, "en"))) {
    const html = renderToStaticMarkup(<ChapterView lang="en" chapter={chapter} />);
    const text = html.replace(/\(Ormawa Wilayah\)|ORNITHOLOGI DAN UNGGAS/g, "").replace(/ (?:id|class|href|popoverTarget|aria-labelledby|data-[a-z]+(?<!data-tip|data-mark))="[^"]*"/gi, "");
    const left = text.match(/\b(?:yang|dan|dari|pada|dengan|untuk|belum|tidak|atau|klaster|gambar|bab|subbab|sumber|jumlah|rata-rata|posisi|fakultas|sekolah|melapor|wilayah|komunitas|pusat|tahun)\b/gi);
    expect(left).toBeNull();
  }
});
