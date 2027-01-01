import { karakter } from "@/assets/karakter";
import buku from "@/assets/perangko/buku.svg";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { sum } from "@/lib/scale";
import { caption, head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { biaya, biayaSkor, MEDIAN_BIAYA, PELAPOR, skor } from "../data";
import type { Text } from "../text.id";

/** 2.6 Biaya satu program, dan seberapa efisien pengurus menilainya. */
export function Biaya({ t, f: { num, pct, share, rupiah }, names }: SectionProps<Text["biaya"]>) {
  const rerata = sum(skor.map((n, i) => n * (i + 1))) / PELAPOR;
  return (
    <Section {...head(t)} art={karakter.evaluator} seed={0.05}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Panel
          {...caption(t.panel26)}
          seed={0.4}
          foot={{ items: [{ value: pct(((skor[3] + skor[4]) / PELAPOR) * 100), note: t.panel26.foot[0] }, { value: num(rerata, 2), note: t.panel26.foot[1] }] }}
        >
          <Bars
            label={t.panel26.title}
            dir="v"
            height={120}
            data={skor.map((value, i) => ({ name: t.panel26.score(i + 1), value }))}
            mute={(d) => d.value < skor[3]}
            format={num}
            tip={(d) => t.panel26.tip(d.value, share(d.value, PELAPOR))}
          />
        </Panel>
      </Flow>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure}>
        <Bars
          label={t.figure.title}
          data={named(biaya, names)}
          value="median"
          dot
          thickness={22}
          axis={3}
          axisLabel={t.figure.axis}
          refs={[{ at: MEDIAN_BIAYA, text: t.figure.reference(rupiah(MEDIAN_BIAYA)) }]}
          hot={(d) => d.id === "OMDA"}
          format={(v) => rupiah(v, 2)}
          axisFormat={(v) => rupiah(v, 0)}
          note={(d) => t.figure.sub(d.n)}
          gain={(d) => (d.id === "Pusat" ? { text: t.figure.highest } : d.id === "OMDA" ? { text: t.figure.lowest, tone: "accent" } : undefined)}
          tip={(d) => [rupiah(d.median, 2), t.figure.sub(d.n)]}
        />
      </Figure>
      <Flow>
        <Prose>{t.body1}</Prose>
        <Stamp {...t.stamp} seed={0.15} art={{ src: buku, tall: 0.8, right: 5 }} />
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.panel27)} seed={0.85} foot={{ lead: t.panel27.foot, items: [{ value: `ρ = ${num(0.11, 2)}` }] }}>
          <Bars
            label={t.panel27.title}
            data={biayaSkor.map((d, i) => ({ ...d, name: t.panel27.names[i] }))}
            value="median"
            dot
            thickness={18}
            gap={14}
            format={(v) => rupiah(v, 1)}
            note={(d) => t.panel27.sub(d.n)}
            tip={(d) => [rupiah(d.median, 2), t.panel27.sub(d.n)]}
          />
        </Panel>
      </Flow>
    </Section>
  );
}
