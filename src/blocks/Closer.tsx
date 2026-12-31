import { Backdrop, type BackdropProps } from "@/dither/Backdrop";
import { Dune } from "@/dither/surfaces";
import { rich } from "@/ui/rich";
import { Stats, type Stat } from "./Stats";
import css from "./closer.module.css";

/** Jembatan ke bab berikutnya di akhir bab. */
export const Closer = ({ title, text, stats, backdrop }: { title: string; text: string; stats: Stat[]; backdrop?: BackdropProps }) => (
  <section className={css.end}>
    {backdrop && <Backdrop {...backdrop} />}
    <div className={css.closer}>
      <Dune seed={0.2} speed={38} />
      <h2>{title}</h2>
      <p className={css.text}>{rich(text)}</p>
      <Stats items={stats} />
    </div>
  </section>
);
