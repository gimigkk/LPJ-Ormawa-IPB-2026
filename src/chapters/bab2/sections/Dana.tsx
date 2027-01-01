import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { Legend } from "@/charts/Legend";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { dana, dana2025, GINI, konsentrasi, MEDIAN_DANA, ormawa, PELAPOR, programOf, teratas, TOTAL_DANA } from "../data";
import type { Text } from "../text.id";

/** 2.5 Dari mana dananya, dan di siapa dana itu terkumpul. Kuning selalu berarti BPPTN. */
export function Dana({ t, orgs, f: { num, pct, share, signed, rupiah }, names }: SectionProps<Text["dana"]> & { orgs: Text["orgs"] }) {
  const bpptn = sum(dana.map((d) => d.bpptn));
  const tanpa = sum(dana.map((d) => d.tanpa));
  const sumber = legend(t.sources, "main", "accent");
  const klaster = named(dana, names).map((d) => ({ ...d, total: d.bpptn + d.non, porsi: (d.non / (d.bpptn + d.non)) * 100 }));
  const split = (d: { non: number; bpptn: number }) => [`${t.sources[0]} ${rupiah(d.non)}`, `${t.sources[1]} ${rupiah(d.bpptn)}`];

  return (
    <Section {...head(t)} art={karakter.pusat} seed={0.5}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Panel {...caption(t.panel23)}>
          <Bars
            label={t.panel23.title}
            data={[
              { name: t.panel23.total, value: TOTAL_DANA, lalu: dana2025.total },
              { name: t.sources[0], value: TOTAL_DANA - bpptn, lalu: dana2025.non },
              { name: t.sources[1], value: bpptn, lalu: dana2025.bpptn },
            ]}
            past={(d) => d.lalu}
            thickness={22}
            gap={14}
            hot={(d) => d.name === t.sources[1]}
            format={(v) => rupiah(v)}
            note={(d) => (d.value === TOTAL_DANA ? `(${signed((d.value / d.lalu - 1) * 100, 1)}%)` : `(${share(d.value, TOTAL_DANA)})`)}
            tip={(d) => t.panel23.tip(rupiah(d.value), rupiah(d.lalu))}
          />
          <Legend items={legend(["2026", "2025"], "main", "mute")} />
        </Panel>
      </Flow>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure12} legend={sumber}>
        <BarTable
          label={t.figure12.title}
          data={klaster}
          head={t.figure12.head}
          columns={[
            { key: "total", title: t.figure12.total[0], short: t.figure12.total[1], bar: true, format: (v) => rupiah(v), note: (d) => `(${share(d.total, TOTAL_DANA)})` },
            { key: "porsi", title: t.figure12.share[0], short: t.figure12.share[1], bar: true, rest: "accent", weight: 1.2, format: (v) => pct(v) },
          ]}
          tip={split}
        />
      </Figure>
      <Flow>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel24)} seed={0.25} foot={{ lead: t.panel24.foot, items: [{ value: num(tanpa) }] }}>
          <Bars
            label={t.panel24.title}
            data={klaster.map((d) => ({ ...d, n: programOf(d.id).n, menerima: programOf(d.id).n - d.tanpa })).sort((a, b) => b.tanpa - a.tanpa)}
            series={[{ key: "tanpa", name: t.panel24.legend[0], tone: "main" }, { key: "menerima", name: t.panel24.legend[1], tone: "mute" }]}
            absolute
            thickness={20}
            gap={10}
            format={num}
            show={(d) => num(d.tanpa)}
            note={(d) => t.panel24.of(d.n)}
            tip={(d) => t.panel24.tip(d.tanpa, d.n)}
          />
          <Legend items={legend(t.panel24.legend, "main", "mute")} />
        </Panel>
      </Flow>

      <Subheading>{t.heading2}</Subheading>
      <Figure {...t.figure13} legend={sumber}>
        <Bars
          label={t.figure13.title}
          data={named(teratas, { ...ormawa, ...orgs }).map((d) => ({ ...d, total: d.non + d.bpptn }))}
          series={[{ key: "non", name: t.sources[0], tone: "main" }, { key: "bpptn", name: t.sources[1], tone: "accent" }]}
          absolute
          axis={3}
          format={(v) => rupiah(v)}
          axisFormat={(v) => rupiah(v, v > 1e9 && v % 1e9 ? 1 : 0)}
          note={(d) => t.figure13.share(share(d.non, d.total))}
          tip={(d) => [t.figure13.full[d.id], ...split(d)]}
        />
      </Figure>
      <Flow>
        <Prose>{t.body2}</Prose>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
        <Panel
          {...caption(t.panel25)}
          seed={0.95}
          foot={{ items: [{ value: num(GINI, 2), note: t.panel25.foot[0] }, { value: rupiah(MEDIAN_DANA), note: t.panel25.foot[1] }] }}
        >
          <Bars
            label={t.panel25.title}
            data={konsentrasi.map((d, i) => ({ ...d, name: t.panel25.names[i] }))}
            value="porsi"
            past={(d) => (d.n / PELAPOR) * 100}
            thickness={22}
            gap={14}
            format={(v) => pct(v)}
            tip={(d) => t.panel25.tip(pct(d.porsi), share(d.n, PELAPOR))}
          />
          <Legend items={legend(t.panel25.legend, "main", "mute")} />
        </Panel>
      </Flow>
    </Section>
  );
}
