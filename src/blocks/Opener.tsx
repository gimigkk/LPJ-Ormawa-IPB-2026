import Image, { type StaticImageData } from "next/image";
import { Veil } from "@/dither/surfaces";
import { Reveal } from "@/ui/Reveal";
import { Words } from "@/ui/Words";
import { Stats, type Stat } from "./Stats";
import css from "./opener.module.css";

export type OpenerProps = {
  art: StaticImageData;
  /** Bagian gambar yang harus kelihatan (object-position). */
  focus?: string;
  /** Bab ke berapa, dari berapa. */
  count: [number, number];
  title: string;
  aside: { title: string; text: string };
};

/** Pembuka bab selayar penuh: ilustrasinya jadi latar, larut jadi piksel di belakang judul yang menempel di bawah layar. */
export const Opener = ({ art, focus, count, title, aside }: OpenerProps) => (
  <Reveal as="header" className={css.opener} data-full>
    <Image src={art} alt="" preload fetchPriority="high" className={css.art} style={{ objectPosition: focus }} />
    <div className={css.text}>
      <div className={css.scrim}><Veil className={css.veil} /></div>
      <h1 className={css.title}><Words>{title}</Words></h1>
      <p className={css.count}>{count[0]}<span>/{count[1]}</span></p>
      <div className={css.aside}>
        <p>{aside.title}</p>
        <p>{aside.text}</p>
      </div>
    </div>
  </Reveal>
);

/** Ringkasan di awal bab: judul dan satu kalimat di kiri, angka utamanya di kanan. */
export const Summary = ({ title, text, stats }: { title: string; text: string; stats: Stat[] }) => (
  <section className={css.summary}>
    <div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
    <div className={css.stats}><Stats size="l" items={stats} /></div>
  </section>
);
