import type { ReactNode } from "react";
import { Cloud } from "@/dither/surfaces";
import { rich } from "@/ui/rich";
import css from "./text.module.css";

/** Dua kolom seperti di buku; di HP jadi satu, kiri dulu. */
export const Columns = ({ children }: { children: ReactNode }) => <div className={css.columns}>{children}</div>;
export const Column = ({ children }: { children: ReactNode }) => <div className={css.column}>{children}</div>;

/** Paragraf naskah: **tebal** dan rujukan otomatis, lihat ui/rich. */
export const Prose = ({ children }: { children: string | string[] }) => (
  <div className={css.prose}>
    {[children].flat().map((text) => <p key={text}>{rich(text)}</p>)}
  </div>
);

/** Judul di dalam subbab: jauh dari bagian sebelumnya, dekat ke isinya. */
export const Subheading = ({ children }: { children: string }) => <h3 className={css.subheading}>{children}</h3>;

/** Pertanyaan pembuka di atas awan dither. */
export const Quote = ({ children }: { children: string }) => (
  <blockquote className={css.quote}>
    <Cloud />
    <p>{children}</p>
  </blockquote>
);
