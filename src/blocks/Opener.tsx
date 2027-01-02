import Image, { type StaticImageData } from "next/image";
import { OpenVeil } from "@/dither/OpenVeil";
import { Words } from "@/ui/Words";
import { Stats, type Stat } from "./Stats";
import css from "./opener.module.css";

export type OpenerProps = {
  art: StaticImageData;
  /** Versi lebar (16:9) untuk layar mendatar. Kalau ada, pembukanya pas satu layar dan gambarnya hampir tidak terpotong. */
  wide?: StaticImageData;
  /** Bagian gambar yang harus kelihatan (object-position). */
  focus?: string;
  /** Bab ke berapa, dari berapa. */
  count: [number, number];
  title: string;
  aside: { title: string; text: string };
};

/**
 * Pembuka bab selayar penuh: ilustrasinya jadi latar, larut jadi piksel di belakang judul yang menempel di bawah layar.
 * Selalu di puncak halaman, jadi data-in-nya sudah terpasang: geraknya mulai begitu halamannya tampil, tidak menunggu skrip.
 */
export const Opener = ({ art, wide, focus, count, title, aside }: OpenerProps) => (
  <header className={css.opener} data-in="" data-full data-wide={wide ? "" : undefined}>
    <picture>
      {wide && <source media="(min-aspect-ratio: 5/4)" srcSet={wide.src} width={wide.width} height={wide.height} />}
      {/* preload cuma tahu gambar 4:5, jadi dimatikan kalau ada versi lebarnya */}
      <Image src={art} alt="" preload={!wide} loading={wide && "eager"} fetchPriority="high" className={css.art} style={{ "--focus": focus }} />
    </picture>
    <div className={css.text}>
      <div className={css.scrim}><OpenVeil className={css.veil} /></div>
      <h1 className={css.title}><Words>{title}</Words></h1>
      <p className={css.count}>{count[0]}<span>/{count[1]}</span></p>
      <div className={css.aside}>
        <p>{aside.title}</p>
        <p>{aside.text}</p>
      </div>
    </div>
  </header>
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
