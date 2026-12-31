import Image from "next/image";
import type { ReactNode } from "react";
import type { Art } from "@/assets/karakter";
import { Dune, Sky } from "@/dither/surfaces";
import { anchor, glue } from "@/ui/rich";
import { Reveal } from "@/ui/Reveal";
import { Words } from "@/ui/Words";
import { Banner } from "./Banner";
import css from "./section.module.css";

export type HeaderProps = {
  /** "1.1" */
  number: string;
  title: string;
  headline: string;
  note?: string;
  art?: Art;
  seed?: number;
};

/** Kepala subbab: tab nomor, lalu banner dengan karakter. Judulnya muncul kata demi kata. */
export function Header({ number, title, headline, note, art, seed }: HeaderProps) {
  const vars = art && { "--art-w": art.src.width, "--art-h": art.src.height, "--size": art.size ?? 1, "--drop": art.drop ?? 0.06 };
  return (
    <Reveal as="header" className={css.header} style={vars}>
      <h2 className={css.tab}>
        <Sky className={css.sky} />
        <span>{number} {glue(title)}</span>
      </h2>
      <Banner className={css.banner} data-art={!!art || undefined}>
        <div className={css.back}>
          <Dune seed={seed} />
          <i className={css.glow} />
          {art && <Image className={css.echo} src={art.src} alt="" />}
        </div>
        <div className={css.text}>
          <p className={css.headline}><Words>{headline}</Words></p>
          {note && <p className={css.note}>{glue(note)}</p>}
        </div>
        {art && (
          <div className={css.art}>
            <div className={css.move}><Image src={art.src} alt="" /></div>
          </div>
        )}
      </Banner>
    </Reveal>
  );
}

/** Satu subbab utuh. `figure` menempel di bawah banner dalam satu kartu; sisanya mengalir di bawah kartu. */
export const Section = ({ figure, children, ...head }: HeaderProps & { figure?: ReactNode; children: ReactNode }) => (
  <section id={anchor(head.number)} className={css.section} data-section>
    <div className={figure ? css.card : undefined}>
      <Header {...head} />
      {figure}
    </div>
    {children}
  </section>
);
