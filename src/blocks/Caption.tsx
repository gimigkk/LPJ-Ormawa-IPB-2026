import { Crumble } from "@/dither/surfaces";
import { glue } from "@/ui/rich";
import css from "./card.module.css";

/** Judul bernomor yang dipakai panel dan kartu gambar. ribbon = pita yang ujungnya pecah jadi balok. */
export function Caption({ number, title, note, ribbon }: { number: string; title: string; note?: string; ribbon?: boolean }) {
  const Tag = ribbon ? "figcaption" : "p";
  return (
    <Tag className={ribbon ? `${css.caption} ${css.ribbon}` : css.caption}>
      {number} <b>{glue(title)}</b>
      {note && <small>{note}</small>}
      {ribbon && <Crumble className={css.crumble} />}
    </Tag>
  );
}
