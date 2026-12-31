import Image, { type StaticImageData } from "next/image";
import { Veil } from "@/dither/surfaces";
import { Reveal } from "@/ui/Reveal";
import { Words } from "@/ui/Words";
import css from "./gallery.module.css";

export type Photo = {
  src: StaticImageData;
  /** Yang tampak di foto, untuk pembaca layar. */
  alt: string;
  /** Organisasinya, lalu klasternya. */
  who: string;
  kind: string;
  caption: string;
  /** Bagian foto yang harus kelihatan (object-position). */
  focus?: string;
};

/** Halaman foto: lima foto berselang lebar dan sempit, ditutup satu kalimat besar. Tepi bawah tiap foto larut jadi piksel. */
export const Gallery = ({ title, text, photos, end }: { title: string; text: string; photos: Photo[]; end: { over: string; title: string; text?: string } }) => (
  <section className={css.gallery}>
    <div className={css.head}>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
    <div className={css.grid}>
      {photos.map((p) => (
        <Reveal as="figure" key={p.who} className={css.photo}>
          <div className={css.frame}>
            <Image src={p.src} alt={p.alt} sizes="(max-width: 640px) 100vw, 60vw" style={{ objectPosition: p.focus }} />
            <Veil className={css.melt} />
            <p className={css.who}><b>{p.who}</b> {p.kind}</p>
          </div>
          <figcaption>{p.caption}</figcaption>
        </Reveal>
      ))}
      <Reveal className={css.end}>
        <p>{end.over}</p>
        <h3><Words>{end.title}</Words></h3>
        {end.text && <p>{end.text}</p>}
      </Reveal>
    </div>
  </section>
);
