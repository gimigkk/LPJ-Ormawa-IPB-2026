import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelGroup } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Units } from "@/charts/Units";
import { kepengurusan } from "@/chapters/bab1/data";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { capaian, PELAPOR, program, programOf, REALISASI, REALISASI_2025, RENCANA, tanpaLebih } from "../data";
import type { Text } from "../text.id";

/** 2.1 Seberapa banyak rencana yang jadi kenyataan. */
export function Realisasi({ t, f: { num, pct, share }, names }: SectionProps<Text["realisasi"]>) {
  const rows = named(program, names).map((d) => ({ ...d, value: (d.realisasi / d.rencana) * 100 }));
  const [ukm, omda, pusat] = [rows[0], rows[4], rows[5]];
  const total = (REALISASI / RENCANA) * 100;
  const isPusat = (d: { id: string }) => d.id === "Pusat";

  return (
    <Section {...head(t)} art={karakter.atlet} seed={0.35}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel13)}>
          <Bars
            label={t.panel13.title}
            data={[{ name: "2026", value: total }, { name: "2025", value: REALISASI_2025 }]}
            names="top"
            track="flat"
            trackTo={100}
            thickness={18}
            gap={14}
            sub={(d) => (d.name === "2026" ? t.panel13.tip(num(REALISASI), num(RENCANA)) : t.panel13.then)}
            mute={(d) => d.name === "2025"}
            format={(v) => pct(v)}
            tip={(d) => [pct(d.value), ...(d.name === "2026" ? [t.panel13.tip(num(REALISASI), num(RENCANA))] : [])]}
          />
        </Panel>
        <Panel
          {...caption(t.panel14)}
          seed={0.6}
          foot={{ lead: t.panel14.foot, items: [{ value: share(tanpaLebih.realisasi, tanpaLebih.rencana) }] }}
        >
          <Units
            label={t.panel14.title}
            side
            down={6}
            data={([["kurang", "mute"], ["pas", "main"], ["lebih", "accent"]] as const).map(([id, tone]) => ({
              name: t.panel14.names[id], value: num(capaian[id]), parts: [{ n: capaian[id], tone }], tip: [t.panel14.tip(share(capaian[id], PELAPOR))],
            }))}
          />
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
          note={(d) => `(${num(d.realisasi)}/${num(d.rencana)})`}
          gain={(d) => (isPusat(d) ? { text: t.figure.lowest, tone: "accent" } : undefined)}
          tip={(d) => t.figure.tip(num(d.realisasi), num(d.rencana), num(d.rencana - d.realisasi))}
        />
      </Figure>

      <Flow>
        <Prose>{t.body2}</Prose>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
        <Panel {...caption(t.panel15)} seed={0.1} foot={{ lead: t.panel15.foot, items: [{ value: num(14.8, 1) }] }}>
          <Bars
            label={t.panel15.title}
            data={[ukm, pusat]}
            value="realisasi"
            names="top"
            track="dither"
            trackTo={(d) => d.rencana}
            thickness={20}
            gap={16}
            hot={isPusat}
            format={num}
            show={(d) => pct(d.value)}
            sub={(d) => t.panel15.sub(num(d.realisasi), num(d.rencana))}
            tip={(d) => t.figure.tip(num(d.realisasi), num(d.rencana), num(d.rencana - d.realisasi))}
          />
        </Panel>
        <Panel {...caption(t.panel16)}>
          {(["pengurus", "realisasi"] as const).map((key) => (
            <PanelGroup key={key} title={t.panel16.groups[key]}>
              <Bars
                label={t.panel16.groups[key]}
                data={[pusat, omda].map((d) => ({ ...d, pengurus: kepengurusan.find((k) => k.id === d.id)!.rata, realisasi: programOf(d.id).realisasi / programOf(d.id).rencana * 100 }))}
                value={key}
                thickness={22}
                gap={8}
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
