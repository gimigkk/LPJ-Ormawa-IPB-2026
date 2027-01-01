import { Dither } from "@/dither/Dither";
import { pacer, wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import css from "./below.module.css";

export type BelowProps = {
  label: string;
  /** Garis batasnya. Semua nilai di `groups` ada di bawahnya. */
  limit: { value: number; text: string };
  /** Yang dibahas punya `hot`, sisanya abu-abu. Di HP kelompok pertama dapat barisnya sendiri. `short` = nama di layar sempit. */
  groups: { name: string; hot?: boolean; rows: { name: string; short: string; value: number }[] }[];
  format: (v: number) => string;
  /** Baris tambahan tooltip untuk satu kelompok. */
  tip: (group: number) => string;
};

/** Nilai yang jatuh di bawah satu batas: barnya menggantung dari garis batas, panjangnya jarak ke garis itu. */
export function Below({ label, limit, groups, format, tip }: BelowProps) {
  const rows = groups.flatMap((g, k) => g.rows.map((r) => ({ ...r, k, gap: limit.value - r.value })));
  const most = Math.max(...rows.map((r) => r.gap));
  const speed = pacer(rows.map((r) => r.gap));
  return (
    <Reveal className={css.below} role="group" aria-label={label} data-marks="" style={{ "--n": rows.length, "--rest": rows.length - groups[0].rows.length }}>
      <b className={css.limit}>{limit.text}</b>
      {groups.map((g, k) => (
        <div key={g.name} className={css.group} data-hot-group={g.hot || undefined} style={{ "--span": g.rows.length }}>
          <p>{g.name}</p>
          {rows.map((r, i) => r.k === k && (
            <div key={r.name} className={css.item} style={{ "--size": r.gap / most, "--wait": `${wait(i, rows.length)}ms` }} {...mark(g.name, [`${r.name}: ${format(r.value)}`, tip(k)], !i)}>
              <div className={css.fill} data-tip-end>
                <Dither tone={g.hot ? "main" : "mute"} speed={speed(r.gap)} shape={{ type: "bar", dir: "down" }} wave={{ phase: (i * 0.23) % 1 }} />
              </div>
              <b><Num>{format(r.value)}</Num></b>
              <span>{r.name}</span>
              <span className={css.short}>{r.short}</span>
            </div>
          ))}
        </div>
      ))}
    </Reveal>
  );
}
