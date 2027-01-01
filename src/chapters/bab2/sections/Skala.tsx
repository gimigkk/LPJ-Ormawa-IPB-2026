import art from "@/assets/bab/bab-2.webp";
import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { Units } from "@/charts/Units";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { jangkauan, PARTISIPASI, PELAPOR, peserta, programOf, skala } from "../data";
import type { Text } from "../text.id";

/** 2.2 Seberapa jauh kegiatannya menjangkau, dan berapa orang yang ikut. */
export function Skala({ t, f: { num, pct, share }, names }: SectionProps<Text["skala"]>) {
  const catatan = sum(skala.map((d) => d.n));
  const luar = catatan - skala[0].n;
  const tones = { internasional: "accent", nasional: "main", ipb: "step2", kosong: "mute" };

  return (
    <Section
      {...head(t)}
      art={karakter.kelautan}
      seed={0.8}
      backdrop={{ src: art.src, from: 0.1 }}
      figure={
        <Figure bare {...t.figure} legend={legend(["2026", "2025"], "main", "mute")}>
          <Bars
            label={t.figure.title}
            data={named(skala, t.figure.names).map((d) => ({ ...d, value: (d.n / catatan) * 100 }))}
            past={(d) => d.lalu}
            axis={4}
            gap={20}
            format={(v) => pct(v)}
            axisFormat={(v) => pct(v, 0)}
            note={(d) => `(${num(d.n)})`}
            gain={(d) => ({ text: t.figure.diff(d.value - d.lalu, num(Math.abs(d.value - d.lalu), 1)) })}
            tip={(d) => t.figure.tip(num(d.n), pct(d.value), pct(d.lalu))}
          />
        </Figure>
      }
    >
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel17)} seed={0.45} foot={{ lead: t.panel17.foot, items: [{ value: num(luar) }] }}>
          <Units
            label={t.panel17.title}
            down={2}
            narrow={3}
            data={named(jangkauan, t.panel17.names).map((d) => ({
              name: d.name, value: num(d.n), note: share(d.n, PELAPOR), parts: [{ n: d.n, tone: tones[d.id] }], tip: [t.panel17.tip(share(d.n, PELAPOR))],
            }))}
          />
        </Panel>
      </Flow>

      <Subheading>{t.heading2}</Subheading>
      <Figure {...t.figure8} legend={legend(t.figure8.legend, "accent")}>
        <BarTable
          label={t.figure8.title}
          data={named(peserta, names).map((d) => ({ ...d, program: programOf(d.id).realisasi, rasio: d.n / programOf(d.id).realisasi }))}
          head={t.figure8.head}
          sub={(d) => t.figure8.sub(programOf(d.id).n)}
          columns={[
            { key: "n", title: t.figure8.total[0], short: t.figure8.total[1], bar: true, format: num, note: (d) => `(${share(d.n, PARTISIPASI)})`, hot: (d) => d.id === "Wilayah" },
            { key: "rasio", title: t.figure8.ratio[0], short: t.figure8.ratio[1], bar: true, weight: 1.35, format: (v) => num(v), tag: (d) => (d.id === "OMDA" ? t.figure8.highest : undefined), hot: (d) => d.id === "OMDA" },
            { key: "program", title: t.figure8.program, format: num },
          ]}
          tip={(d) => t.figure8.tip(num(d.n), num(d.program), num(d.rasio))}
        />
      </Figure>
      <Flow>
        <Prose>{t.body2}</Prose>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
      </Flow>
    </Section>
  );
}
