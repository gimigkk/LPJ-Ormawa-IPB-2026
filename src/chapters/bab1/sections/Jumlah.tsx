import art from "@/assets/bab/bab-1.webp";
import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Changes } from "@/charts/Units";
import { caption, head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { perubahan, tahun } from "../data";
import type { Text } from "../text.id";

/** 1.1 Berapa Ormawa yang tercatat, dan dari mana tambahannya. */
export function Jumlah({ t, f: { num, signed }, names }: SectionProps<Text["jumlah"]>) {
  return (
    <Section
      {...head(t)}
      art={karakter.atlet}
      backdrop={{ src: art.src, from: 0.47 }}
      figure={
        <Figure bare {...t.figure}>
          <Bars
            label={t.figure.title}
            dir="v"
            height={300}
            data={tahun.map((d) => ({ ...d, value: d.lapor ?? d.total }))}
            track="dither"
            trackTo={(d) => d.total}
            show={(d) => num(d.total)}
            axis={4}
            axisLabel={t.figure.axis}
            sub={(d) => t.figure.by[d.lapor ? 1 : 0]}
            format={num}
            callouts={(d) => (d.lapor ? [{ from: d.lapor, to: d.total, tone: "mute", ...t.figure.no }, { from: 0, to: d.lapor, ...t.figure.yes }] : [])}
            tip={(d) => (d.lapor ? t.figure.tipRoster : [t.figure.tipSk(num(d.total))])}
          />
        </Figure>
      }
    >
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading}</Subheading>
        <Prose>{t.body}</Prose>
        <Panel {...caption(t.panel)}>
          <Changes
            label={t.panel.title}
            data={named(perubahan, names)}
            total={{ name: t.panel.total, note: t.panel.span(tahun[1].total, tahun[2].total) }}
            signed={signed}
            tip={(d) => t.panel.tip(d.delta, signed(d.delta))}
          />
        </Panel>
      </Flow>
    </Section>
  );
}
