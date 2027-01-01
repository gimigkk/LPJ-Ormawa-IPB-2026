import type { ComponentType } from "react";
import type { Formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import type { Klaster } from "./klaster";

/** Satu bab yang sudah ada isinya. */
export type ChapterModule = {
  /** Bahasa yang naskahnya sudah ada. Di bahasa lain babnya tampil sebagai "segera hadir". */
  langs: Lang[];
  Page: ComponentType<{ lang: Lang; /** Alamat bab berikutnya, kalau sudah terbit. */ next?: string }>;
  /** Ilustrasi pembukanya, diambil duluan begitu kursor mendekati tautannya. */
  art: { tall: string; wide?: string };
  /** Ringkasan satu kalimat untuk mesin pencari. */
  description: (lang: Lang) => string;
  /** Daftar subbab untuk navigasi. */
  sections: (lang: Lang) => { number: string; title: string }[];
};

/** Yang diterima tiap berkas di `sections/`: naskah subbabnya sendiri, format angka, dan nama klaster dalam bahasanya. */
export type SectionProps<T> = { t: T; f: Formatter; names: Record<Klaster, string> };
