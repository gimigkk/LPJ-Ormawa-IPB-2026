import type { ComponentType } from "react";
import type { Formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { ThemeName } from "@/theme/tones";
import type { Klaster } from "./klaster";

/** Bab berikutnya: warnanya, dan alamatnya kalau sudah terbit dalam bahasa itu. */
export type NextChapter = { theme: ThemeName; href?: string };

/** Satu bab yang sudah ada isinya. */
export type ChapterModule = {
  /** Bahasa yang naskahnya sudah ada. Di bahasa lain babnya tampil sebagai "segera hadir". */
  langs: Lang[];
  Page: ComponentType<{ lang: Lang; next?: NextChapter }>;
  /** Ringkasan satu kalimat untuk mesin pencari. */
  description: (lang: Lang) => string;
  /** Daftar subbab untuk navigasi. */
  sections: (lang: Lang) => { number: string; title: string }[];
};

/** Yang diterima tiap berkas di `sections/`: naskah subbabnya sendiri, format angka, dan nama klaster dalam bahasanya. */
export type SectionProps<T> = { t: T; f: Formatter; names: Record<Klaster, string> };
