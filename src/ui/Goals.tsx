import shapes from "@/assets/sdg/gambar.svg";
import css from "./goals.module.css";

/** Ikon satu atau beberapa tujuan SDG, berjajar, dengan warna resminya. */
export const Goals = ({ of }: { of: readonly number[] }) => (
  <span className={css.goals} role="img" aria-label={`SDG ${of.join(", ")}`}>
    {of.map((n) => <svg key={n} aria-hidden><use href={`${shapes.src}#g${n}`} /></svg>)}
  </span>
);
