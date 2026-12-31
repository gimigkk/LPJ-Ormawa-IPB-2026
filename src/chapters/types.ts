import type { ComponentType } from "react";
import type { Formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

/** Satu bab yang sudah ada isinya. */
export type ChapterModule = {
  Page: ComponentType<{ lang: Lang }>;
  /** Ringkasan satu kalimat untuk mesin pencari. */
  description: (lang: Lang) => string;
  /** Daftar subbab untuk navigasi. */
  sections: (lang: Lang) => { number: string; title: string }[];
};

/** Yang diterima tiap berkas di `sections/`: naskah subbabnya sendiri dan format angka bahasanya. */
export type SectionProps<T> = { t: T; f: Formatter };
