import Image, { type StaticImageData } from "next/image";
import { Dune } from "@/dither/surfaces";
import { Num } from "@/ui/Num";
import { glue } from "@/ui/rich";
import { Reveal } from "@/ui/Reveal";
import { Words } from "@/ui/Words";
import css from "./stamp.module.css";

export type StampProps = {
  text: string;
  note: string;
  /** Gambarnya: `tall` = tingginya dibanding perangko (1 = pas), `right` = jaraknya dari tepi kanan dalam persen lebar, `drop` = bagian bawah yang tersembunyi. */
  art?: { src: StaticImageData; tall: number; right: number; drop?: number };
  /** Atau foto yang mengisi sisi kanannya sampai ke tepi berlubang. */
  photo?: StaticImageData;
  /** Sebagai ganti gambar: satu angka besar dan satuannya. */
  figure?: { value: string; unit: string };
  /** Selebar halaman, bukan selebar kolom teks. */
  wide?: boolean;
  seed?: number;
};

/** Perangko: satu kalimat simpulan di antara naskah, dengan tepi berlubang. Jeda di antara kartu-kartu grafik. */
export const Stamp = ({ text, note, art, photo, figure, wide, seed }: StampProps) => (
  <Reveal as="aside" className={css.stamp} data-wide={wide || undefined}>
    <div className={css.sheet}>
      <div className={css.face} />
      {photo ? <Image src={photo} alt="" className={css.photo} /> : <div className={css.plate}><Dune seed={seed} /></div>}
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
      <p className={css.note}>{glue(note)}</p>
    </div>
    {figure && <p className={css.figure}><b><Num>{figure.value}</Num></b>{figure.unit}</p>}
  </Reveal>
);
