import art from "@/assets/bab/bab-3.webp";
import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Units } from "@/charts/Units";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { FREKUENSI, frekuensi, PELAPOR } from "../data";
import type { Text } from "../text.id";

const TONES = { tidak: "mute", jarang: "step1", sedang: "step2", sering: "step4" };

/** 3.1 Seberapa sering Ormawa berkolaborasi, dan klaster mana yang paling jarang. */
export function Intensitas({ t, f: { num, pct, share }, names }: SectionProps<Text["intensitas"]>) {
  const semua = Object.fromEntries(FREKUENSI.map((key) => [key, sum(frekuensi.map((d) => d[key]))])) as Record<(typeof FREKUENSI)[number], number>;
  const rows = [{ name: t.figure.all, id: "semua", ...semua }, ...named(frekuensi, names)].map((d) => ({ ...d, n: sum(FREKUENSI.map((key) => d[key])) }));
  const label = FREKUENSI.map((key) => t.names[key]);

  return (
    <Section
      {...head(t)}
      art={karakter.evaluator}
      seed={0.35}
      backdrop={{ src: art.src, from: 0.1 }}
      figure={
        <Figure bare {...t.figure} legend={legend(label, ...FREKUENSI.map((key) => TONES[key]))}>
          <Bars
            label={t.figure.title}
            data={rows}
            series={FREKUENSI.map((key) => ({ key, name: t.names[key], tone: TONES[key] }))}
            hot={(d) => d.id === "OMDA"}
            format={num}
            inside={(d, key) => pct((d[key as "sering"] / d.n) * 100, 0)}
            rail={(d) => share(d.sering, d.n)}
            tip={(d) => FREKUENSI.map((key) => t.figure.tip(t.names[key], d[key], share(d[key], d.n)))}
          />
        </Figure>
      }
    >
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel30)} seed={0.6}>
          <Units
            label={t.panel30.title}
            down={2}
            narrow={3}
            data={FREKUENSI.toReversed().map((key) => ({
              name: t.names[key], value: num(semua[key]), note: share(semua[key], PELAPOR), parts: [{ n: semua[key], tone: TONES[key] }], tip: [t.panel30.tip(share(semua[key], PELAPOR))],
            }))}
          />
          <PanelNote>{t.panel30.often(num(semua.sedang + semua.sering), share(semua.sedang + semua.sering, PELAPOR))}</PanelNote>
        </Panel>
      </Flow>
      <Flow>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
      </Flow>
    </Section>
  );
}
