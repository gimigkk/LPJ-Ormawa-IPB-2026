/** Teks antarmuka. Isi bab ada di berkas text tiap bab, bukan di sini. */
export type Lang = "id" | "en";

const id = {
  siteName: "LPJ Ormawa IPB 2026",
  siteTitle: "Laporan Pertanggungjawaban Ormawa IPB University 2026",
  owner: ["Direktorat Kemahasiswaan", "IPB University"],
  skip: "Lompat ke isi",
  chapters: "Daftar bab",
  sections: "Isi bab ini",
  section: "Subbab",
  language: "Bahasa",
  read: "Baca bab ini",
  soon: "Segera hadir",
  draft: "Pratinjau dari draft. Angka, teks, dan gambar belum final.",
  notFound: "Halaman ini tidak ada",
  goHome: "Ke beranda",
  notFoundHint: "Mungkin tautannya salah, atau babnya belum terbit.",
};
export type Dict = typeof id;

/** Inggris menyusul: isi `en: Dict` di sini, text.en.ts di tiap bab, lalu app/(en)/en/. Lihat README. */
const dictionaries: Partial<Record<Lang, Dict>> = { id };

export const dict = (lang: Lang): Dict => dictionaries[lang] ?? id;
/** Pilihan di navigasi. Yang belum ada isinya tampil redup, dan jadi tautan sendiri begitu kamusnya diisi. */
export const languages = ([["id", "Indonesia"], ["en", "English"]] as const).map(([code, name]) => ({ code, name, ready: code in dictionaries }));
/** Alamat dalam bahasa itu: Indonesia di akar, bahasa lain berawalan. */
export const path = (lang: Lang, slug = "") => `${lang === "id" ? "" : `/${lang}`}/${slug}`;
