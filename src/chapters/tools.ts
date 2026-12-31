import type { HeaderProps } from "@/blocks/Section";

/* Naskah satu subbab juga memuat teks grafik dan panelnya. Dua ini memungut yang dibaca kepala subbab dan judul panel saja. */
export const head = ({ number, title, headline, note }: HeaderProps) => ({ number, title, headline, note });
export const caption = ({ number, title, note }: { number: string; title: string; note?: string }) => ({ number, title, note });

/** Nama-nama dari naskah, dipasangkan dengan warnanya. */
export const legend = (names: string[], ...tones: string[]) => names.map((name, i) => ({ name, tone: tones[i] }));
