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
  /** Yang dibahas punya `hot`, sisanya abu-abu. */
  groups: { name: string; hot?: boolean; rows: { name: string; value: number }[] }[];
  format: (v: number) => string;
  /** Baris tambahan tooltip untuk satu kelompok. */
  tip: (group: number) => string;
};

/** Nilai yang jatuh di bawah satu batas: barnya menggantung dari garis batas, panjangnya jarak ke garis itu. Di layar sempit garisnya berdiri di kiri. */
export function Below({ label, limit, groups, format, tip }: BelowProps) {
  const rows = groups.flatMap((g, k) => g.rows.map((r) => ({ ...r, k, gap: limit.value - r.value })));
  const most = Math.max(...rows.map((r) => r.gap));
  const speed = pacer(rows.map((r) => r.gap));
  return (
    <Reveal className={css.below} role="group" aria-label={label} data-marks="" style={{ "--n": rows.length }}>
      <b className={css.limit}>{limit.text}</b>
      {groups.map((g, k) => (
        <div key={g.name} className={css.group} data-hot-group={g.hot || undefined} data-one={g.rows.length === 1 || undefined} style={{ "--span": g.rows.length }}>
          <p>{g.name}</p>
          {rows.map((r, i) => r.k === k && (
            <div key={r.name} className={css.item} style={{ "--size": r.gap / most, "--wait": `${wait(i, rows.length)}ms` }} {...mark(g.name, [`${r.name}: ${format(r.value)}`, tip(k)], !i)}>
              <span>{r.name}</span>
              <div className={css.bar}>
                <div className={css.fill} data-tip-end>
                  {(["right", "down"] as const).map((dir) => (
                    <i key={dir} data-dir={dir}><Dither tone={g.hot ? "main" : "mute"} speed={speed(r.gap)} shape={{ type: "bar", dir }} wave={{ phase: (i * 0.23) % 1 }} /></i>
                  ))}
                </div>
                <b><Num>{format(r.value)}</Num></b>
              </div>
            </div>
          ))}
        </div>
      ))}
    </Reveal>
  );
}
