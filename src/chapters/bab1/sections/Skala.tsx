import art from "@/assets/bab/bab-1.webp";
import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { BarTable } from "@/charts/BarTable";
import { Range } from "@/charts/Range";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { kepengurusan, POSISI, semua } from "../data";
import type { Text } from "../text.id";

/** 1.3 Besarnya kepengurusan tiap klaster. */
export function Skala({ t, f: { num, share }, names }: SectionProps<Text["skala"]>) {
  const rows = named(kepengurusan, names);
  return (
    <Section
      {...head(t)}
      art={karakter.pusat}
      backdrop={{ src: art.src, from: 0.6 }}
      seed={0.55}
      figure={
        <Figure bare {...t.figure} legend={legend(t.figure.legend, "main", "accent")}>
          <BarTable
            label={t.figure.title}
            data={rows}
            head={t.figure.head}
            sub={(d) => `(n=${d.n})`}
            columns={[
              { key: "posisi", title: t.figure.total[0], short: t.figure.total[1], bar: true, format: num, note: (d) => `(${share(d.posisi, POSISI)})`, hot: (d) => d.id === "Wilayah" },
              { key: "rata", title: t.figure.mean[0], short: t.figure.mean[1], bar: true, weight: 1.35, format: (v) => num(v, 1), tag: (d) => (d.id === "Pusat" ? t.figure.highest : d.id === "OMDA" ? t.figure.lowest : undefined), hot: (d) => d.id === "OMDA" },
              { key: "median", title: t.figure.median, format: (v) => num(v, v % 1 ? 1 : 0) },
              { key: "maks", title: t.figure.max, format: num, hot: (d) => d.id === "Pusat" },
            ]}
            tip={(d) => t.figure.tip(num(d.posisi), d.n, num(d.rata, 1), num(d.median, d.median % 1 ? 1 : 0), num(d.maks))}
          />
        </Figure>
      }
    >
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.panel)}>
          <Range
            label={t.panel.title}
            ends={[{ name: t.panel.ends[0], tone: "main" }, { name: t.panel.ends[1], tone: "accent" }]}
            data={[{ name: t.panel.all, ...semua }, ...rows].map((d, i) => ({ name: d.name, from: d.median, to: d.rata, lead: !i }))}
            format={(v) => num(v, 1)}
            axisFormat={num}
          />
        </Panel>
      </Flow>
    </Section>
  );
}
