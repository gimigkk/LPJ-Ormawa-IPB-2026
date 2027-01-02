import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelGroup, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stats } from "@/blocks/Stats";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Shift } from "@/charts/Shift";
import { Units } from "@/charts/Units";
import { kepengurusan } from "@/chapters/bab1/data";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { capaian, PELAPOR, program, programOf, REALISASI, REALISASI_2025, RENCANA, SELISIH, tanpaLebih } from "../data";
import type { Text } from "../text.id";

/** 2.1 Seberapa banyak rencana yang jadi kenyataan. */
export function Realisasi({ t, f: { num, pct, share }, names }: SectionProps<Text["realisasi"]>) {
  const rows = named(program, names).map((d) => ({ ...d, value: (d.realisasi / d.rencana) * 100 }));
  const [ukm, omda, pusat] = [rows[0], rows[4], rows[5]];
  const total = (REALISASI / RENCANA) * 100;
  const isPusat = (d: { id: string }) => d.id === "Pusat";

  return (
    <Section {...head(t)} art={karakter.agro} seed={0.35}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel13)}>
          <Shift
            label={t.panel13.title}
            name={t.panel13.row}
            from={{ name: "2025", value: REALISASI_2025 }}
            to={{ name: "2026", value: total }}
            span={[85, 100]}
            axis={3}
            format={(v) => pct(v)}
            axisFormat={(v) => pct(v, 0)}
          />
        </Panel>
        <Panel {...caption(t.panel14)}>
          <Units
            label={t.panel14.title}
            side
            down={6}
            slim={8}
            data={([["kurang", "step1"], ["pas", "step2"], ["lebih", "step4"]] as const).map(([id, tone]) => ({
              name: t.panel14.names[id], value: num(capaian[id]), parts: [{ n: capaian[id], tone }], tip: [t.panel14.tip(share(capaian[id], PELAPOR))],
            }))}
          />
          <PanelNote>{t.panel14.without(share(tanpaLebih.realisasi, tanpaLebih.rencana))}</PanelNote>
        </Panel>
      </Flow>

      <Subheading>{t.heading2}</Subheading>
      <Figure {...t.figure} legend={legend(t.figure.legend, "main", "mute", "accent")}>
        <Bars
          label={t.figure.title}
          data={rows}
          track="dither"
          trackTo={100}
          axis={4}
          axisLabel={t.figure.axis}
          refs={[{ at: total, text: t.figure.reference(pct(total)) }]}
          hot={isPusat}
          format={(v) => pct(v)}
          axisFormat={(v) => pct(v, 0)}
          note={(d) => t.figure.of(num(d.realisasi), num(d.rencana))}
          gain={(d) => (isPusat(d) ? { text: t.figure.lowest, tone: "accent" } : undefined)}
          tip={(d) => t.figure.tip(num(d.realisasi), num(d.rencana), num(d.rencana - d.realisasi))}
        />
      </Figure>

      <Flow>
        <Prose>{t.body2}</Prose>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
        <Panel {...caption(t.panel15)}>
          <Stats size="s" items={[{ value: num(SELISIH, 1), note: t.panel15.unit }]} />
          <Bars
            label={t.panel15.title}
            data={[ukm, pusat]}
            track="flat"
            trackTo={100}
            thickness={22}
            gap={10}
            column
            hot={isPusat}
            between={{ from: pusat.value, to: ukm.value, text: t.panel15.gap(num(SELISIH, 1)) }}
            format={(v) => pct(v)}
            tip={(d) => [t.panel15.tip(num(d.realisasi), num(d.rencana))]}
          />
        </Panel>
        <Panel {...caption(t.panel16)}>
          {(["pengurus", "realisasi"] as const).map((key) => (
            <PanelGroup key={key} title={t.panel16.groups[key]}>
              <Bars
                label={t.panel16.groups[key]}
                data={[pusat, omda].map((d) => ({ ...d, pengurus: kepengurusan.find((k) => k.id === d.id)!.rata, realisasi: programOf(d.id).realisasi / programOf(d.id).rencana * 100 }))}
                value={key}
                thickness={20}
                gap={6}
                hot={isPusat}
                format={(v) => (key === "pengurus" ? num(v, 1) : pct(v))}
              />
            </PanelGroup>
          ))}
        </Panel>
      </Flow>
    </Section>
  );
}
