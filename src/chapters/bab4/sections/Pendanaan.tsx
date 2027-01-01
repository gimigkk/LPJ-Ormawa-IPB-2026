import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { nonBpptn, pendanaan } from "../data";
import type { Text } from "../text.id";

/** 4.2 Akses dananya sangat beda antarklaster, realisasinya hampir sama. Yang berwarna dua ujungnya: OMDA dan Pusat. */
export function Pendanaan({ t, f: { num, pct }, names }: SectionProps<Text["pendanaan"]>) {
  const [without, done, left] = t.figure.columns;
  return (
    <Section {...head(t)} art={karakter.agro} seed={0.55}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Panel
          {...caption(t.panel41)}
          seed={0.6}
          foot={{ items: [nonBpptn.tanpa, nonBpptn.nol].map((n, i) => ({ value: num(n), note: t.panel41.foot[i] })) }}
        >
          <Bars
            label={t.panel41.title}
            data={[nonBpptn.total, nonBpptn.median].map((value, i) => ({ name: t.panel41.names[i], value, tip: t.panel41.tips[i] }))}
            names="top"
            thickness={22}
            gap={14}
            track="flat"
            trackTo={100}
            format={(v) => pct(v)}
            tip={(d) => [pct(d.value), d.tip]}
          />
        </Panel>
      </Flow>
      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure} legend={legend(t.figure.legend, "main", "mute")}>
        <BarTable
          label={t.figure.title}
          data={named(pendanaan, names).map((d) => ({ ...d, akses: (d.tanpa / d.n) * 100, tercapai: (d.realisasi / d.rencana) * 100, sisa: d.rencana - d.realisasi }))}
          head={t.figure.head}
          columns={[
            { key: "akses", title: without, bar: true, top: 100, format: (v) => pct(v) },
            { key: "tercapai", title: done, bar: true, top: 100, format: (v) => pct(v) },
            { key: "sisa", title: left, keep: true, format: (v) => num(v) },
          ]}
          mute={(d) => d.id !== "OMDA" && d.id !== "Pusat"}
          tip={(d) => t.figure.tip(d.tanpa, d.n, num(d.realisasi), num(d.rencana))}
        />
      </Figure>
      <Flow><Prose>{t.body1}</Prose></Flow>
    </Section>
  );
}
