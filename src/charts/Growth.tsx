import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { Arrow } from "./Arrow";
import { layoutGrowth, type GrowthRow } from "./growth.layout";
import css from "./growth.module.css";

export type GrowthProps<D extends GrowthRow> = {
  label: string;
  data: D[];
  /** Judul kolom nama, nilai awal, dan nilai akhirnya. */
  head: Record<"name" | "from" | "to", string>;
  format: (v: number) => string;
  /** Perubahannya, dalam persen. */
  changeFormat: (v: number) => string;
  tip: (d: D) => string;
};

/** Naik turunnya tiap baris dalam persen, sebagai panah yang berangkat dari satu garis. Angkanya di sisi garis yang kosong. Yang melewati skala panahnya putus. */
export function Growth<D extends GrowthRow>({ label, data, head, format, changeFormat, tip }: GrowthProps<D>) {
  const { zero, rows } = layoutGrowth(data);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.head}><span>{head.name}</span><span>{head.from}</span><span>{head.to}</span></div>
      {rows.map(({ d, change, ...at }, i) => (
        <div key={d.name} className={css.row} style={{ "--wait": `${wait(i, rows.length)}ms` }} {...mark(d.name, [tip(d)], i === 0)}>
          <span className={css.name}>{d.name}</span>
          <div className={css.plot}>
            <i style={{ left: `${zero}%` }} />
            <Arrow {...at} pin tone={at.back ? "mute" : "main"} start={<b className={css.change}>{changeFormat(change)}</b>} end={null} />
          </div>
          <span className={css.from}>{format(d.from)}</span><b>{format(d.to)}</b>
        </div>
      ))}
    </Reveal>
  );
}
