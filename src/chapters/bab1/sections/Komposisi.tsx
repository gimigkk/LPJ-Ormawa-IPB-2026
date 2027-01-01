import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Legend } from "@/charts/Legend";
import { Units } from "@/charts/Units";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { klaster, komunitas, omda, TERDAFTAR, wilayah } from "../data";
import type { Text } from "../text.id";

/** 1.2 Isi tiap klaster dan perubahannya sejak 2025. */
export function Komposisi({ t, f: { num, share, signed }, names }: SectionProps<Text["komposisi"]>) {
  const growth = (k: { total: number; prev?: number }) => signed(k.total - k.prev!);
  const growthPct = (k: { total: number; prev?: number }) => `${signed((k.total / k.prev! - 1) * 100, 1)}%`;

  return (
    <Section
      {...head(t)}
      art={karakter.budaya}
      seed={0.3}
      figure={
        <Figure bare {...t.figure} legend={legend(t.figure.legend, "main", "step4")}>
          <Bars
            label={t.figure.title}
            data={named(klaster, names)}
            value="total"
            axis={4}
            axisLabel={t.figure.axis}
            format={num}
            note={(d) => `(${share(d.total, TERDAFTAR)})`}
            gain={(d) => (d.prev ? { text: t.figure.gain(d.id, growth(d), growthPct(d)), tone: d.id === "Wilayah" ? "mute" : undefined } : undefined)}
            tip={(d) => t.figure.tip(d.total, d.prev, d.prev ? growth(d) : undefined)}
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
          <Units
            label={t.panel.title}
            down={3}
            data={named([komunitas, omda, wilayah], names).map((k) => ({
              name: k.name,
              sub: t.panel.sub(k.prev!, k.total),
              value: growth(k),
              note: t.panel.gain(k.id, growthPct(k)),
              parts: [{ n: k.prev!, tone: "main" }, { n: k.total - k.prev!, tone: "accent" }],
              tip: t.figure.tip(k.total, k.prev, growth(k)),
            }))}
          />
          <Legend items={legend(t.panel.legend, "main", "accent")} />
        </Panel>
      </Flow>
    </Section>
  );
}
