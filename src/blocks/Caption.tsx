import { glue } from "@/ui/rich";
import css from "./card.module.css";

/** Judul bernomor yang dipakai panel dan kartu gambar. */
export function Caption({ number, title, note, as: Tag = "p" }: { number?: string; title: string; note?: string; as?: "p" | "figcaption" }) {
  return (
    <Tag className={css.caption}>
      {number && <span>{number} </span>}<b>{glue(title)}</b>
      {note && <small>{note}</small>}
    </Tag>
  );
}
