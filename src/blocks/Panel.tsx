import type { ReactNode } from "react";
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
  children: ReactNode;
};

/** Kartu kecil di samping teks: judul, isi bebas, dan kaki biru. */
export const Panel = ({ number, title, note, foot, seed, children }: PanelProps) => (
  <article id={anchor(number)} className={css.panel}>
    <div className={css.main}>
      <Caption number={number} title={title} note={note} />
      {children}
    </div>
    {foot && <Stats deep size="s" seed={seed} {...foot} />}
  </article>
);

/* ---------- isi panel selain angka dan chart ---------- */
export const PanelNote = ({ children }: { children: ReactNode }) => <p className={css.note}>{children}</p>;
export const PanelHeading = ({ children }: { children: ReactNode }) => <p className={css.heading}>{children}</p>;
/** Satu dari beberapa chart kecil dalam satu panel. */
export const PanelGroup = ({ title, children }: { title: string; children: ReactNode }) => <div className={css.group}><p>{title}</p>{children}</div>;
export const Steps = ({ items }: { items: string[] }) => <ol className={css.steps}>{items.map((text) => <li key={text}>{text}</li>)}</ol>;
