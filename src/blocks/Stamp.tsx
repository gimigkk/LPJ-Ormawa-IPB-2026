import Image, { type StaticImageData } from "next/image";
import { Dune, Mist } from "@/dither/surfaces";
import { Num } from "@/ui/Num";
import { glue } from "@/ui/rich";
import { Reveal } from "@/ui/Reveal";
import { Words } from "@/ui/Words";
import css from "./stamp.module.css";

export type StampProps = {
  text: string;
  note: string;
  /** Keterangan kecil di bawah judulnya (cuma yang berangka). */
  sub?: string;
  /** Gambarnya: `tall` = tingginya dibanding perangko (1 = pas), `right` = jaraknya dari tepi kanan dalam persen lebar, `drop` = bagian bawah yang tersembunyi. */
  art?: { src: StaticImageData; tall: number; right: number; drop?: number };
  /** Atau foto yang mengisi sisi kanannya sampai ke tepi berlubang. */
  photo?: StaticImageData;
  /** Sebagai ganti gambar: satu angka besar dan satuannya. */
  figure?: { value: string; unit: string };
  /** Atau beberapa angka berketerangan, selebar perangkonya. */
  facts?: { value: string; text: string; tone?: string }[];
  /** Selebar halaman, bukan selebar kolom teks. */
  wide?: boolean;
  seed?: number;
};

/** Perangko: satu kalimat simpulan di antara naskah, dengan tepi berlubang. Jeda di antara kartu-kartu grafik. */
export const Stamp = ({ text, note, sub, art, photo, figure, facts, wide, seed }: StampProps) => (
  <Reveal as="aside" className={css.stamp} data-wide={wide || undefined} data-facts={!!facts || undefined}>
    <div className={css.sheet}>
      <div className={css.face} />
      {facts ? <Mist className={css.mist} /> : photo ? <Image src={photo} alt="" className={css.photo} /> : <div className={css.plate}><Dune seed={seed} /></div>}
    </div>
    {art && (
      <div className={css.cut}>
        <Image
          src={art.src}
          alt=""
          className={css.art}
          style={{ "--tall": art.tall, "--right": `${art.right}%`, "--drop": art.drop ?? 0, aspectRatio: art.src.width / art.src.height }}
        />
      </div>
    )}
    <div className={css.text}>
      <p className={css.line}><Words>{text}</Words></p>
      {sub && <p className={css.sub}>{sub}</p>}
      {!!facts?.length && <dl className={css.facts}>{facts.map((d) => <div key={d.text}><dt style={d.tone ? { color: `var(--${d.tone})` } : undefined}><Num>{d.value}</Num></dt><dd>{d.text}</dd></div>)}</dl>}
      <p className={css.note}>{glue(note)}</p>
    </div>
    {figure && <p className={css.figure}><b><Num>{figure.value}</Num></b>{figure.unit}</p>}
  </Reveal>
);
