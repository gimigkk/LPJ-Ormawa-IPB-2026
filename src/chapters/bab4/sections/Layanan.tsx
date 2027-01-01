import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelGroup, PanelHalves } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Diverging } from "@/charts/Diverging";
import { Range } from "@/charts/Range";
import { Shift } from "@/charts/Shift";
import { caption, head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { indeks, kepuasan, komunikasi, KRITIK, layanan, masukan, PELAPOR, perbaikan, RHO_KOMUNIKASI, SARAN } from "../data";
import type { Text } from "../text.id";

/** 4.3 Seberapa puas Ormawa dengan Ditmawa, apa yang diminta diperbaiki, dan kaitannya dengan seringnya berkomunikasi. */
export function Layanan({ t, f: { num, pct, share } }: SectionProps<Text["layanan"]>) {
  const { figure, figure27, panel42, panel44 } = t;
  return (
    <Section {...head(t)} art={karakter.kelautan} seed={0.15}>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Panel {...caption(panel42)}>
        <PanelHalves>
          <PanelGroup title={panel42.row}>
            <Shift
              label={panel42.title}
              name={panel42.row}
              from={{ name: "2025", value: indeks.lalu }}
              to={{ name: "2026", value: indeks.skor }}
              span={[3, 4.5]}
              axis={3}
              format={(v) => num(v, 2)}
              axisFormat={(v) => num(v, 1)}
            />
          </PanelGroup>
          <PanelGroup title={panel42.group}>
            <Bars
              label={panel42.group}
              data={named(kepuasan, panel42.names).map((d) => ({ ...d, value: (d.n / PELAPOR) * 100 }))}
              thickness={20}
              gap={12}
              sub={(d) => panel42.sub[d.id]}
              mute={(d) => d.id === "kurang"}
              format={(v) => pct(v)}
              tip={(d) => [pct(d.value), panel42.tip(d.n)]}
            />
          </PanelGroup>
        </PanelHalves>
      </Panel>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...figure}>
        <Diverging
          label={figure.title}
          data={named(layanan, figure.names).map((d) => ({ ...d, parts: [d.kurang, d.netral, d.puas] as const }))}
          sides={figure.sides}
          format={(v) => share(v, PELAPOR)}
          rail={(d) => num(d.skor, 2)}
          tip={(d) => d.parts.map((n, k) => figure.tip(figure.sides[k], n, share(n, PELAPOR)))}
        />
      </Figure>
      <Flow><Prose>{t.body1}</Prose></Flow>

      <Flow>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.panel43)} seed={0.4}>
          <Bars
            label={t.panel43.title}
            data={named(perbaikan, t.panel43.names).map((d) => ({ ...d, value: (d.n / PELAPOR) * 100 }))}
            names="top"
            thickness={18}
            gap={14}
            format={(v) => pct(v)}
            tip={(d) => [pct(d.value), t.panel43.tip(num(d.n))]}
          />
        </Panel>
      </Flow>
      <Figure {...figure27}>
        <Range
          label={figure27.title}
          data={named(masukan, figure27.names).map((d) => ({ ...d, from: (d.saran / SARAN) * 100, to: (d.kritik / KRITIK) * 100 }))}
          ends={[{ name: figure27.ends[0], tone: "step2" }, { name: figure27.ends[1], tone: "step4" }]}
          stack
          format={(v) => pct(v)}
          axisFormat={(v) => pct(v, 0)}
          tip={(d) => [figure27.tip(d.saran, d.kritik)]}
        />
      </Figure>
      <Flow>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
        <Panel
          {...caption(panel44)}
          seed={0.8}
          foot={{ lead: panel44.foot, items: [{ value: `ρ = ${num(RHO_KOMUNIKASI, 2)}` }], ruler: { at: RHO_KOMUNIKASI, ends: panel44.ends } }}
        >
          <Bars
            label={panel44.title}
            data={named(komunikasi, panel44.names).map((d) => ({ ...d, value: d.skor }))}
            names="top"
            thickness={18}
            gap={14}
            trackTo={5}
            sub={(d) => panel44.sub(d.n, share(d.n, PELAPOR))}
            format={(v) => num(v, 2)}
          />
        </Panel>
      </Flow>
    </Section>
  );
}
