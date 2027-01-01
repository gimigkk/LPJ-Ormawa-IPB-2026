import type { HeaderProps } from "@/blocks/Section";

/* Naskah satu subbab juga memuat teks grafik dan panelnya. Dua ini memungut yang dibaca kepala subbab dan judul panel saja. */
export const head = ({ number, title, headline, note }: HeaderProps) => ({ number, title, headline, note });
export const caption = <N extends string | undefined>({ number, title, note }: { number?: N; title: string; note?: string }) => ({ number: number as N, title, note });

/** Data di data.ts cuma punya `id`; namanya, sesuai bahasa, dipasang di sini. */
export const named = <K extends string, D extends { id: K }>(data: readonly D[], names: Record<K, string>) => data.map((d) => ({ ...d, name: names[d.id] }));

/** Nama-nama dari naskah, dipasangkan dengan warnanya. */
export const legend = (names: string[], ...tones: string[]) => names.map((name, i) => ({ name, tone: tones[i] }));
