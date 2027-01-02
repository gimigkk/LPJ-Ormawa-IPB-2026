import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Growth } from "@/charts/Growth";
import { Legend } from "@/charts/Legend";
import { Sankey } from "@/charts/Sankey";
import { Units } from "@/charts/Units";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { dana, dana2025, danaKlaster2025, GINI, konsentrasi, MEDIAN_DANA, ormawa, PELAPOR, programOf, teratas, TOTAL_DANA } from "../data";
import type { Text } from "../text.id";

/** 2.5 Dari mana dananya, dan di siapa dana itu terkumpul. Kuning selalu berarti BPPTN. */
export function Dana({ t, orgs, f: { num, pct, share, rupiah, signed }, names }: SectionProps<Text["dana"]> & { orgs: Text["orgs"] }) {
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
            note={(d) => (d.value === TOTAL_DANA ? t.panel23.down(share(d.lalu - d.value, d.lalu)) : t.panel23.of(share(d.value, TOTAL_DANA)))}
            tip={(d) => t.panel23.tip(rupiah(d.value), rupiah(d.lalu))}
          />
          <Legend items={legend(["2026", "2025"], "main", "mute")} />
        </Panel>
      </Flow>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure12}>
        <Sankey
          label={t.figure12.title}
          head={{ from: t.figure12.from, to: t.figure12.head, value: t.figure12.total, side: t.figure12.share }}
          sources={[
            { name: t.sources[1], amount: bpptn, tone: "accent", face: { tone: "accent2", shades: [0, 2] as [number, number] } },
            { name: t.sources[0], amount: TOTAL_DANA - bpptn, tone: "main", face: { tone: "step4" } },
          ].map(({ amount, ...s }) => {
            const porsi = share(amount, TOTAL_DANA);
            return { ...s, value: rupiah(amount), share: porsi, note: t.panel23.of(porsi), tip: [rupiah(amount), t.panel23.of(porsi)] };
          })}
          data={klaster.map((d) => ({ name: d.name, parts: [d.bpptn, d.non], value: rupiah(d.total), share: share(d.total, TOTAL_DANA), side: [rupiah(d.non), pct(d.porsi)], tip: split(d) }))}
        />
      </Figure>
      <Panel {...caption(t.change)}>
        <Growth
          label={t.change.title}
          head={t.change.head}
          data={klaster.map((d) => ({ name: d.name, from: danaKlaster2025[d.id], to: d.total }))}
          format={(v) => rupiah(v)}
          changeFormat={(v) => `${signed(v, 1)}%`}
          tip={(d) => (d.to > d.from ? t.change.up : t.change.down)(rupiah(Math.abs(d.to - d.from)))}
        />
      </Panel>
      <Flow><Prose>{t.body1}</Prose></Flow>
      <Panel {...caption(t.panel24)}>
        <Units
          label={t.panel24.title}
          rows
          down={2}
          narrow={3}
          data={klaster.map((d) => ({ ...d, n: programOf(d.id).n, dapat: programOf(d.id).n - d.tanpa })).sort((a, b) => b.dapat - a.dapat).map((d) => ({
            name: d.name, value: num(d.dapat), note: t.panel24.of(d.n),
            parts: [{ n: d.dapat, tone: "accent" }, { n: d.tanpa, tone: "mute" }], tip: t.panel24.tip(d.dapat, d.n),
          }))}
        />
        <Legend items={legend(t.panel24.legend, "accent", "mute")} />
        <PanelNote>{t.panel24.all(num(PELAPOR - tanpa), num(tanpa))}</PanelNote>
      </Panel>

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
          gain={(d) => (d.id === "eksekutif" ? { text: t.figure13.most(rupiah(d.bpptn)), tone: "accent" } : undefined)}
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
          foot={{ lead: t.panel25.foot(rupiah(MEDIAN_DANA)), items: [{ value: num(GINI, 2) }], ruler: { at: GINI, ends: t.panel25.ends } }}
        >
          <Bars
            label={t.panel25.title}
            data={(["n", "porsi"] as const).map((key, i) => {
              const [atas, tengah, bawah] = konsentrasi.map((d) => (key === "n" ? (d.n / PELAPOR) * 100 : d.porsi));
              return { name: t.panel25.rows[i], atas, tengah, bawah };
            })}
            series={[
              { key: "atas", name: t.panel25.names[0], tone: "step4" },
              { key: "tengah", name: t.panel25.names[1], tone: "step2" },
              { key: "bawah", name: t.panel25.names[2], tone: "step1" },
            ]}
            names="top"
            thickness={26}
            format={(v) => pct(v)}
            parts={(d, key) => pct(d[key as "atas"])}
          />
          <Legend items={legend(t.panel25.names, "step4", "step2", "step1")} />
        </Panel>
      </Flow>
    </Section>
  );
}
