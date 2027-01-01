import { Backdrop, type BackdropProps } from "@/dither/Backdrop";
import { Dune } from "@/dither/surfaces";
import { rich } from "@/ui/rich";
import css from "./closer.module.css";

/** Jembatan ke bab berikutnya di akhir bab. */
export const Closer = ({ title, text, backdrop }: { title: string; text: string; backdrop?: BackdropProps }) => (
  <section className={css.end}>
    {backdrop && <Backdrop {...backdrop} />}
    <div className={css.closer}>
      <Dune seed={0.2} speed={38} />
      <h2>{title}</h2>
      <p>{rich(text)}</p>
    </div>
  </section>
);
