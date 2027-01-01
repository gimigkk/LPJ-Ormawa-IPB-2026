import { Ruler, type RulerProps } from "@/charts/Ruler";
import { Dune } from "@/dither/surfaces";
import { Num } from "@/ui/Num";
import { glue } from "@/ui/rich";
import { Reveal } from "@/ui/Reveal";
import css from "./stats.module.css";

/** `title` = nama tebal di bawah angkanya, lalu `note`. */
export type Stat = { value: string; label?: string; title?: string; note?: string; tone?: string };

export type StatsProps = {
  items: Stat[];
  /** s = kaki panel, l = pembuka bab */
  size: "s" | "l";
  /** Di atas latar tua; `seed` menggeser lipatannya. */
  deep?: boolean;
  seed?: number;
  /** Teks di kiri, angkanya pindah ke kanan. */
  lead?: { title: string; note?: string };
  /** Penggaris 0 sampai 1 di bawah angkanya. */
  ruler?: RulerProps;
};

/** Angka berjajar. Semua angkanya sejajar walau ada label atau catatan yang dua baris. */
export function Stats({ items, size, deep, seed, lead, ruler }: StatsProps) {
  const row = items.some((it) => it.label) ? 2 : 1;
  const rows = row + (items.some((it) => it.note) ? 1 : 0);
  return (
    <Reveal className={css.stats} data-size={size} data-deep={deep || undefined} data-lead={!!lead || undefined} style={{ "--n": items.length, "--chars": items.reduce((s, it) => s + it.value.length, 0), "--row": row, "--rows": rows }}>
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
            <Num>{it.value}</Num>
          </b>
          {it.note && <span className={css.small}>{it.title && <b>{it.title}</b>}{glue(it.note)}</span>}
        </p>
      ))}
      {ruler && <div className={css.ruler}><Ruler {...ruler} /></div>}
    </Reveal>
  );
}
