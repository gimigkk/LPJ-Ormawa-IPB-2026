import { Dune } from "@/dither/surfaces";
import { Num } from "@/ui/Num";
import { glue } from "@/ui/rich";
import { Reveal } from "@/ui/Reveal";
import css from "./stats.module.css";

export type Stat = { value: string; label?: string; note?: string; tone?: string; up?: boolean };

export type StatsProps = {
  items: Stat[];
  /** s = kaki panel, m = isi panel, l = pembuka bab */
  size?: "s" | "m" | "l";
  /** Di atas latar tua; `seed` menggeser lipatannya. */
  deep?: boolean;
  seed?: number;
  /** Teks di kiri, angkanya pindah ke kanan. */
  lead?: { title: string; note?: string };
};

/** Angka berjajar. Semua angkanya sejajar walau ada label atau catatan yang dua baris. */
export function Stats({ items, size = "m", deep, seed, lead }: StatsProps) {
  const row = items.some((it) => it.label) ? 2 : 1;
  const rows = row + (items.some((it) => it.note) ? 1 : 0);
  return (
    <Reveal className={css.stats} data-size={size} data-deep={deep || undefined} data-lead={!!lead || undefined} style={{ "--n": items.length, "--row": row, "--rows": rows }}>
      {deep && <Dune seed={seed} />}
      {lead && (
        <p className={css.lead}>
          <b>{lead.title}</b>
          {lead.note && <span className={css.small}>{lead.note}</span>}
        </p>
      )}
      {items.map((it, i) => (
        <p key={i} className={css.cell} data-tone={!!it.tone || undefined} style={{ "--wait": `${i * 90}ms`, ...(it.tone && !deep && { "--c": `var(--${it.tone})` }) }}>
          {it.label && <span className={css.small}>{it.label}</span>}
          <b className={css.big}>
            {it.up && <svg className={css.up} viewBox="0 0 7 4" aria-hidden><path d="M3 0h1v1h1v1h1v1h1v1h-7v-1h1v-1h1v-1h1z" /></svg>}
            <Num>{it.value}</Num>
          </b>
          {it.note && <span className={css.small}>{glue(it.note)}</span>}
        </p>
      ))}
    </Reveal>
  );
}
