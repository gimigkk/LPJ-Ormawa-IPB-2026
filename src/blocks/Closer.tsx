import { Backdrop, type BackdropProps } from "@/dither/Backdrop";
import { Dune } from "@/dither/surfaces";
import { dict, type Lang } from "@/lib/i18n";
import { ChapterLink } from "@/site/ChapterLink";
import { rich } from "@/ui/rich";
import css from "./closer.module.css";

export type CloserProps = {
  lang: Lang;
  /** Baris kecil di atas judulnya. */
  label?: string;
  title: string;
  /** Kosong di bab terakhir, yang isinya `recap`. */
  text?: string;
  /** Rekap seluruh laporan, satu kolom tiap kelompok bab. */
  recap?: { from: string; title: string; lines: string[] }[];
  /** "Bab II". Bab terakhir tidak punya. */
  next?: string;
  /** Alamat bab berikutnya. Selama belum ada, yang tampil "Bab II segera hadir". */
  href?: string;
  backdrop?: BackdropProps;
};

/** Jembatan ke bab berikutnya di akhir bab. Warnanya tetap warna bab yang sedang dibaca, seperti di draft. */
export const Closer = ({ lang, label, title, text, recap, next, href, backdrop }: CloserProps) => (
  <section className={css.end}>
    {backdrop && <Backdrop {...backdrop} />}
    <div className={css.closer} data-recap={!!recap || undefined}>
      <Dune seed={0.2} speed={38} />
      <h2>{label && <small>{label}</small>}{title}</h2>
      {recap && <ul className={css.recap}>{recap.map((d) => <li key={d.title}><small>{d.title}, {d.from}</small><b>{d.lines[0]}</b><span>{d.lines[1]}</span></li>)}</ul>}
      {(text || next) && <div>
        {text && <p>{rich(text)}</p>}
        {next && (href
          ? <ChapterLink className={css.button} href={href}>{dict(lang).next} {next}</ChapterLink>
          : <p className={css.soon}>{next} {dict(lang).soon.toLowerCase()}</p>)}
      </div>}
    </div>
  </section>
);
