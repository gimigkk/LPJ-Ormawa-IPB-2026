import { karakter } from "@/assets/karakter";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Pair, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { caption, head } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { kelompokDana } from "../data";
import type { Text } from "../text.id";

/** 2.7 Dana yang lebih besar: programnya lebih banyak, tapi rencananya tidak lebih tercapai. */
export function Kaitan({ t, f: { num, pct } }: SectionProps<Text["kaitan"]>) {
  const rows = kelompokDana.map((d, i) => ({ ...d, name: t.groups[i] }));
  const shared = { data: rows, thickness: 20, gap: 12 };
  return (
    <Section {...head(t)} art={karakter.evaluator} seed={0.7}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
      </Flow>
      <Pair>
        <Panel {...caption(t.panel28)} seed={0.15} foot={{ lead: t.panel28.foot, items: [{ value: `ρ = ${num(0.68, 2)}` }], ruler: { at: 0.68, ends: t.ends } }}>
          <Bars {...shared} label={t.panel28.title} value="program" format={(v) => num(v, 1)} tip={(d) => [num(d.program, 1), t.tip(d.n)]} />
        </Panel>
        <Panel {...caption(t.panel29)} seed={0.55} foot={{ lead: t.panel29.foot, items: [{ value: `ρ = ${num(0.13, 2)}` }], ruler: { at: 0.13, ends: t.ends } }}>
          <Bars {...shared} label={t.panel29.title} value="realisasi" dot tone="step2" axis={2} axisFormat={(v) => pct(v, 0)} format={(v) => pct(v)} tip={(d) => [pct(d.realisasi), t.tip(d.nPersen)]} />
        </Panel>
      </Pair>
      <Subheading>{t.heading2}</Subheading>
      <Flow><Prose>{t.body2}</Prose></Flow>
    </Section>
  );
}
