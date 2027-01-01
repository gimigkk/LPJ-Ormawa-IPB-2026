import type { ReactNode } from "react";
import { rich } from "@/ui/rich";
import css from "./text.module.css";

export type PlanProps = {
  /** Kosongkan kalau judul bagian di atasnya sudah menyebut usulan ini. */
  title?: string;
  /** Siapa yang diminta bergerak. */
  who: string;
  /** Usulannya, satu kalimat. */
  act: string;
  /** Keterangan berlabel di bawahnya: temuan yang melatarinya dan indikator yang dipantau. */
  facts: { name: string; text: string }[];
};

/** Satu usulan, sebagai teks tanpa kartu: angkanya ada di kalimat, grafiknya sudah ada di bagian sebelumnya. */
export const Plan = ({ title, who, act, facts }: PlanProps) => (
  <section className={css.plan}>
    {title && <h4>{title}</h4>}
    <small>{who}</small>
    <p>{act}</p>
    <dl>{facts.map((d) => <div key={d.name}><dt>{d.name}</dt><dd>{rich(d.text)}</dd></div>)}</dl>
  </section>
);

/** Dua usulan berdampingan, dipisah satu garis tegak. */
export const Plans = ({ children }: { children: ReactNode }) => <div className={css.plans}>{children}</div>;
