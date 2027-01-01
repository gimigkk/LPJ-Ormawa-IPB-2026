import Link from "next/link";
import { Backdrop, type BackdropProps } from "@/dither/Backdrop";
import { Dune } from "@/dither/surfaces";
import type { NextChapter } from "@/chapters/types";
import { dict, type Lang } from "@/lib/i18n";
import { rich } from "@/ui/rich";
import css from "./closer.module.css";

export type CloserProps = {
  lang: Lang;
  title: string;
  text: string;
  /** "Bab II". Bab terakhir tidak punya. */
  next?: string;
  /** Warna dan alamat bab berikutnya. Selama alamatnya belum ada, yang tampil "Bab II segera hadir". */
  to?: NextChapter;
  backdrop?: BackdropProps;
};

/** Jembatan ke bab berikutnya di akhir bab, sudah memakai warna bab itu. */
export const Closer = ({ lang, title, text, next, to, backdrop }: CloserProps) => (
  <section className={css.end}>
    {backdrop && <Backdrop {...backdrop} />}
    <div className={css.closer} data-theme={to?.theme}>
      <Dune seed={0.2} speed={38} />
      <h2>{title}</h2>
      <div>
        <p>{rich(text)}</p>
        {next && (to?.href
          ? <Link className={css.button} href={to.href}>{dict(lang).next} {next}</Link>
          : <p className={css.soon}>{next} {dict(lang).soon.toLowerCase()}</p>)}
      </div>
    </div>
  </section>
);
