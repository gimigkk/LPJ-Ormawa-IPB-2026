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
  next: "Lanjut ke",
  soon: "Segera hadir",
  draft: "Pratinjau dari draft. Angka, teks, dan gambar belum final.",
  footer: {
    report: "Laporan Pertanggungjawaban",
    name: ["Ormawa IPB", "2026"],
    address: ["Gedung Andi Hakim Nasoetion Lt. 1,", "Kampus IPB Dramaga,", "Bogor 16680, Jawa Barat"],
    contents: "Isi laporan",
    related: "Tautan terkait",
    links: [
      { name: "IPB University", href: "https://www.ipb.ac.id" },
      { name: "Ditmawa IPB", href: "https://kemahasiswaan.ipb.ac.id" },
      { name: "LPJ Ormawa 2025", href: "https://laporanormawaipb2025.id" },
    ],
    with: "Berkolaborasi dengan",
    top: "Kembali ke atas",
    rights: "© 2027 Direktorat Kemahasiswaan IPB University",
  },
  notFound: "Halaman ini tidak ada",
  goHome: "Ke beranda",
  notFoundHint: "Mungkin tautannya salah, atau babnya belum terbit.",
};
export type Dict = typeof id;

const en: Dict = {
  siteName: "IPB Student Organizations Report 2026",
  siteTitle: "IPB University Student Organizations Accountability Report 2026",
  owner: ["Directorate of Student Affairs", "IPB University"],
  skip: "Skip to content",
  chapters: "Chapters",
  sections: "In this chapter",
  section: "Section",
  language: "Language",
  next: "Continue to",
  soon: "Coming soon",
  draft: "Preview from a draft. Figures, text, and images are not final.",
  footer: {
    report: "Accountability Report",
    name: ["IPB Student Organizations", "2026"],
    address: ["Andi Hakim Nasoetion Building, 1st Floor,", "IPB Dramaga Campus,", "Bogor 16680, West Java, Indonesia"],
    contents: "Contents",
    related: "Related links",
    links: [
      { name: "IPB University", href: "https://www.ipb.ac.id" },
      { name: "Student Affairs", href: "https://kemahasiswaan.ipb.ac.id" },
      { name: "2025 Report", href: "https://laporanormawaipb2025.id" },
    ],
    with: "In collaboration with",
    top: "Back to top",
    rights: "© 2027 Directorate of Student Affairs, IPB University",
  },
  notFound: "This page does not exist",
  goHome: "Go to the home page",
  notFoundHint: "The link may be wrong, or the chapter has not been published yet.",
};

const dictionaries: Record<Lang, Dict> = { id, en };
export const dict = (lang: Lang) => dictionaries[lang];
export const languages: { code: Lang; name: string }[] = [{ code: "id", name: "Indonesia" }, { code: "en", name: "English" }];
/** Alamat dalam bahasa itu: Indonesia di akar, bahasa lain berawalan. */
export const path = (lang: Lang, slug = "") => `${lang === "id" ? "" : `/${lang}`}/${slug}`;
