import type { ReactNode } from "react";
import { anchor, rich } from "@/ui/rich";
import { Caption } from "./Caption";
import { Stats, type StatsProps } from "./Stats";
import css from "./card.module.css";

export type PanelProps = {
  /** "Panel 1"; jadi tujuan rujukan di teks. Kosong kalau panelnya tidak ada di buku. */
  number?: string;
  title: string;
  note?: string;
  /** Kaki biru. */
  foot?: Pick<StatsProps, "items" | "lead">;
  seed?: number;
  /** Di kartu lebar judulnya sebaris dengan kepala chart, yang harus rata kanan (Units `end`). */
  inline?: boolean;
  /** Tepi atasnya berlubang seperti perangko. */
  stub?: boolean;
  children: ReactNode;
};

/** Kartu kecil di samping teks: judul, isi bebas, dan kaki biru. */
export const Panel = ({ number, title, note, foot, seed, inline, stub, children }: PanelProps) => (
  <article id={number && anchor(number)} className={stub ? `${css.panel} ${css.stub}` : css.panel}>
    <div className={css.main} data-inline={inline || undefined}>
      <Caption number={number} title={title} note={note} />
      {children}
    </div>
    {foot && <Stats deep size="s" seed={seed} {...foot} />}
  </article>
);

/* ---------- isi panel selain angka dan chart ---------- */
/** Satu kalimat pelengkap di bawah chart, boleh ada **tebal**-nya. Angka yang jadi simpulan panelnya pakai `foot`. */
export const PanelNote = ({ children }: { children: string }) => <p className={css.note}>{rich(children)}</p>;
export const PanelHeading = ({ children }: { children: ReactNode }) => <p className={css.heading}>{children}</p>;
/** Satu dari beberapa chart kecil dalam satu panel. */
export const PanelGroup = ({ title, children }: { title: string; children: ReactNode }) => <div className={css.group}><p>{title}</p>{children}</div>;
/** Satu daftar panjang dibagi dua: berdampingan di panel selebar halaman, menyambung ke bawah kalau sempit. */
export const PanelHalves = ({ children }: { children: ReactNode }) => <div className={css.halves}>{children}</div>;
/** Daftar tanpa urutan, jadi tanpa nomor. */
export const Points = ({ items }: { items: string[] }) => <ul className={css.points}>{items.map((text) => <li key={text}>{text}</li>)}</ul>;
