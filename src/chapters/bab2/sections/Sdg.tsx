import art from "@/assets/bab/bab-2.webp";
import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Donut } from "@/charts/Donut";
import { sum } from "@/lib/scale";
import { Goals } from "@/ui/Goals";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { kaitan, lingkungan, PELAPOR, sdg } from "../data";
import type { Text } from "../text.id";

/** 2.4 SDG mana yang paling banyak dan paling sedikit disentuh. */
export function Sdg({ t, f: { num, pct, share } }: SectionProps<Text["sdg"]>) {
  const total = sum(sdg.map((d) => d.n));
  const note = (d: { n: number }) => `(${share(d.n, total)})`;
  const tip = (d: { n: number }) => t.figure.tip(num(d.n), share(d.n, total));
  const tones = { semua: "step4", sebagian: "step2", beberapa: "mute", belum: "accent" };

  return (
    <Section
      {...head(t)}
      art={karakter.kelautan}
      seed={0.65}
      backdrop={{ src: art.src, from: 0.4 }}
      figure={
        <Figure bare {...t.figure} legend={legend(t.figure.legend, "main", "accent", "mute")}>
          <Bars
            label={t.figure.title}
            data={named(sdg, t.names).map((d) => ({ ...d, name: d.name.replace(/^SDG (\d+)/, "$1.") }))}
            icon={(d) => <Goals of={d.goals} />}
            value="n"
            thickness={22}
            gap={10}
            axis={4}
            hot={(d) => d.id === "lingkungan"}
            mute={(d) => d.id === "lain"}
            format={num}
            note={note}
            tip={(d) => [...tip(d), ...(d.goals.length > 1 ? [`SDG ${d.goals.join(", ")}`] : [])]}
          />
        </Figure>
      }
    >
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Flow>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel21)}>
          <Donut
            label={t.panel21.title}
            center={{ value: share(kaitan[0].n + kaitan[1].n, PELAPOR), label: t.panel21.center }}
            data={named(kaitan, t.panel21.names).map((d) => ({ name: d.name, value: d.n, tone: tones[d.id] }))}
            format={(v) => share(v, PELAPOR)}
            extra={(v) => `(${num(v)})`}
            tip={(d, part) => [t.panel21.tip(d.value), pct(part * 100)]}
          />
        </Panel>
      </Flow>
      <Flow>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.panel22)} seed={0.3}>
          <Bars
            label={t.panel22.title}
            data={named(lingkungan, t.names)}
            value="n"
            thickness={20}
            gap={10}
            hot={(d) => d.id === "s6" || d.id === "s7"}
            format={num}
            note={note}
            tip={tip}
          />
          <PanelNote>{t.panel22.all(share(sum(lingkungan.map((d) => d.n)), total))}</PanelNote>
        </Panel>
      </Flow>
    </Section>
  );
}
