import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelGroup, PanelNote, Points } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Units } from "@/charts/Units";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { klaster, komunitas, omda, PELAPOR, TERDAFTAR } from "../data";
import type { Text } from "../text.id";

/** Prioritas pendampingan: paling banyak separuhnya melapor. */
const priority = (k: { lapor: number; total: number }) => k.lapor / k.total <= 0.5;

/** 1.6 Siapa yang sudah dan belum melapor, lalu arah pendampingannya. */
export function Cakupan({ t, f: { num, pct, share }, names }: SectionProps<Text["cakupan"]>) {
  const belum = TERDAFTAR - PELAPOR;

  return (
    <Section {...head(t)} art={karakter.media} seed={0.15}>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Panel inline {...caption(t.panel9)}>
        <Units
          label={t.panel9.title}
          side
          end
          down={5}
          narrow={10}
          data={[{ name: t.panel9.yes, n: PELAPOR, tone: "main" }, { name: t.panel9.no, n: belum, tone: "mute" }].map(({ name, n, tone }) => ({
            name, value: num(n), note: share(n, TERDAFTAR), parts: [{ n, tone }], tip: [t.panel9.tip(share(n, TERDAFTAR))],
          }))}
        />
      </Panel>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure} legend={legend(t.figure.legend, "main", "mute", "accent")}>
        <Bars
          label={t.figure.title}
          data={named(klaster, names).map((d) => ({ ...d, value: (d.lapor / d.total) * 100 })).sort((a, b) => b.value - a.value || b.total - a.total)}
          track="dither"
          trackTo={100}
          axis={4}
          axisLabel={t.figure.axis}
          hot={priority}
          format={(v) => pct(v)}
          axisFormat={(v) => pct(v, 0)}
          note={(d) => `(${d.lapor}/${d.total})`}
          gain={(d) => (d.id === "OMDA" ? { text: t.figure.gain, tone: "accent" } : undefined)}
          tip={(d) => t.figure.tip(d.lapor, d.total)}
        />
      </Figure>
      <Flow>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel10)}>
          <Units
            label={t.panel10.title}
            side
            down={3}
            data={[
              { name: names.Komunitas, n: komunitas.total - komunitas.lapor, tone: "accent" },
              { name: names.OMDA, n: omda.total - omda.lapor, tone: "accent2" },
            ].concat({ name: t.panel10.other, n: belum - sum([komunitas, omda].map((k) => k.total - k.lapor)), tone: "mute" })
              .map(({ name, n, tone }) => ({ name, value: num(n), note: share(n, belum), parts: [{ n, tone }], tip: t.panel10.tip(n, share(n, belum)) }))}
          />
        </Panel>
      </Flow>

      <Flow>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.panel11)} seed={0.35}>
          <PanelGroup title={t.panel11.text}>
            <Bars
              label={t.panel11.title}
              names="top"
              track="flat"
              trackTo={100}
              thickness={18}
              gap={14}
              data={named([omda, komunitas], names).map((d) => ({ ...d, value: (d.lapor / d.total) * 100 }))}
              hot={(d) => d.id === "OMDA"}
              format={(v) => pct(v)}
              sub={(d) => t.panel11.sub(d.total - d.prev!, pct((d.total / d.prev! - 1) * 100))}
              tip={(d) => t.figure.tip(d.lapor, d.total)}
            />
          </PanelGroup>
          <PanelGroup title={t.panel11.heading}>
            <Points items={t.panel11.steps} />
          </PanelGroup>
          <PanelNote>{t.panel11.next}</PanelNote>
        </Panel>
      </Flow>

      <Flow>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
        <Panel stub {...caption(t.panel12)}>
          <Bars
            label={t.panel12.title}
            data={[TERDAFTAR, PELAPOR].map((value, i) => ({ ...t.panel12.sources[i], value }))}
            names="top"
            track="flat"
            trackTo={TERDAFTAR}
            thickness={18}
            gap={14}
            format={num}
            sub={(d) => d.use}
            tip={(d) => [d.use]}
          />
          <PanelNote>{t.panel12.differ}</PanelNote>
        </Panel>
      </Flow>
    </Section>
  );
}
