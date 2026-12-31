import type { ReactNode } from "react";
import { Mist } from "@/dither/surfaces";
import { anchor } from "@/ui/rich";
import { Caption } from "./Caption";
import { Stats, type StatsProps } from "./Stats";
import css from "./card.module.css";

export type PanelProps = {
  /** "Panel 1"; jadi tujuan rujukan di teks. */
  number: string;
  title: string;
  note?: string;
  /** Kaki biru. */
  foot?: Pick<StatsProps, "items" | "lead">;
  seed?: number;
  /** Kertas sobek, untuk catatan sumber dan metode. */
  paper?: boolean;
  children: ReactNode;
};

/** Kartu kecil di samping teks: judul, isi bebas, dan kaki biru. */
export const Panel = ({ number, title, note, foot, seed, paper, children }: PanelProps) => (
  <article id={anchor(number)} className={css.panel} data-paper={paper || undefined}>
    <div className={css.main}>
      {!paper && <Mist />}
      <Caption number={number} title={title} note={note} />
      {children}
    </div>
    {foot && <Stats deep size="s" seed={seed} {...foot} />}
  </article>
);

/* ---------- isi panel selain angka dan chart ---------- */
export const PanelNote = ({ children }: { children: ReactNode }) => <p className={css.note}>{children}</p>;
export const PanelHeading = ({ children }: { children: ReactNode }) => <p className={css.heading}>{children}</p>;
export const Steps = ({ items }: { items: string[] }) => <ol className={css.steps}>{items.map((text) => <li key={text}>{text}</li>)}</ol>;
export const Notes = ({ items }: { items: { title: string; text: string }[] }) => (
  <dl className={css.notes}>
    {items.map((it) => <div key={it.title}><dt>{it.title}</dt><dd>{it.text}</dd></div>)}
  </dl>
);
