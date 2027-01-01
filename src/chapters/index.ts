import type { Lang } from "@/lib/i18n";
import type { ThemeName } from "@/theme/tones";
import bab1 from "./bab1";
import bab2 from "./bab2";
import type { ChapterModule } from "./types";

export type Chapter = {
  number: number;
  slug: Record<Lang, string>;
  title: Record<Lang, string>;
  /** Nama pendek untuk navigasi atas. */
  short: Record<Lang, string>;
  theme: ThemeName;
  /** Kosong = belum ada drafnya: halamannya tidak dibuat dan judulnya di footer belum jadi tautan. */
  module?: ChapterModule;
};

/** Kelima bab. Judul Bab 3–5 dari repo riset, belum tentu sama dengan naskah akhirnya. */
export const chapters: Chapter[] = [
  {
    number: 1, theme: "blue", module: bab1,
    slug: { id: "lanskap", en: "landscape" },
    title: { id: "Lanskap dan Dinamika Ormawa", en: "Landscape and Dynamics" },
    short: { id: "Lanskap", en: "Landscape" },
  },
  {
    number: 2, theme: "green", module: bab2,
    slug: { id: "kinerja", en: "performance" },
    title: { id: "Kinerja dan Kapasitas Berkarya", en: "Performance and the Capacity to Create" },
    short: { id: "Kinerja", en: "Performance" },
  },
  {
    number: 3, theme: "purple",
    slug: { id: "kolaborasi", en: "collaboration" },
    title: { id: "Ruang Kolaborasi", en: "Spaces for Collaboration" },
    short: { id: "Kolaborasi", en: "Collaboration" },
  },
  {
    number: 4, theme: "gold",
    slug: { id: "refleksi", en: "reflection" },
    title: { id: "Refleksi Kinerja", en: "Reflecting on Performance" },
    short: { id: "Refleksi", en: "Reflection" },
  },
  {
    number: 5, theme: "maroon",
    slug: { id: "prestasi", en: "flagship" },
    title: { id: "Jejak Prestasi dan Program Unggulan", en: "Awards and Flagship Programmes" },
    short: { id: "Prestasi", en: "Flagship" },
  },
];

/** Sudah ada isinya dalam bahasa itu? Kalau belum, di navigasi dan footer tampil sebagai "segera hadir". */
export const published = (c: Chapter, lang: Lang) => !!c.module?.langs.includes(lang);
