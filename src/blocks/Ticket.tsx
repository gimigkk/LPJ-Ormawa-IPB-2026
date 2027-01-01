import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Dune } from "@/dither/surfaces";
import { anchor } from "@/ui/rich";
import { Reveal } from "@/ui/Reveal";
import { Caption } from "./Caption";
import css from "./card.module.css";

export type TicketProps = {
  number: string;
  title: string;
  note?: string;
  art: StaticImageData;
  seed?: number;
  /** Chart di kaki yang tua: pakai tone yang muda, misalnya "step1". */
  children: ReactNode;
};

/** Panel bertepi perangko: judulnya di atas gambar, chart-nya di kaki berwarna tua. */
export const Ticket = ({ number, title, note, art, seed, children }: TicketProps) => (
  <article id={anchor(number)} className={`${css.panel} ${css.stub}`}>
    <Reveal className={css.cover}>
      <Image src={art} alt="" className={css.art} />
      <Caption number={number} title={title} note={note} />
    </Reveal>
    <div className={css.deep}><Dune seed={seed} />{children}</div>
  </article>
);
