import Link from "next/link";
import { Backdrop, type BackdropProps } from "@/dither/Backdrop";
import { Dune } from "@/dither/surfaces";
import { dict, type Lang } from "@/lib/i18n";
import { rich } from "@/ui/rich";
import css from "./closer.module.css";

export type CloserProps = {
  lang: Lang;
  title: string;
  text: string;
  /** "Bab II". Bab terakhir tidak punya. */
  next?: string;
  /** Alamat bab berikutnya. Selama belum ada, yang tampil "Bab II segera hadir". */
  href?: string;
  backdrop?: BackdropProps;
};

/** Jembatan ke bab berikutnya di akhir bab. Warnanya tetap warna bab yang sedang dibaca, seperti di draft. */
export const Closer = ({ lang, title, text, next, href, backdrop }: CloserProps) => (
  <section className={css.end}>
    {backdrop && <Backdrop {...backdrop} />}
    <div className={css.closer}>
      <Dune seed={0.2} speed={38} />
      <h2>{title}</h2>
      <div>
        <p>{rich(text)}</p>
        {next && (href
          ? <Link className={css.button} href={href}>{dict(lang).next} {next}</Link>
          : <p className={css.soon}>{next} {dict(lang).soon.toLowerCase()}</p>)}
      </div>
    </div>
  </section>
);
