import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { caption, head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { BERPRESTASI, internal, klaster, PELAPOR, PRESTASI, satu, selisih, skala } from "../data";
import type { Text } from "../text.id";

/** 5.1 Berapa prestasi yang tercatat, klaster mana penyumbangnya, dan kenapa rincian skalanya belum cocok. */
export function Sebaran({ t, f: { num, pct, share }, names }: SectionProps<Text["sebaran"]>) {
  const { figure, panel47, panel48 } = t;
  return (
    <Section {...head(t)} art={karakter.atlet} seed={0.1}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Panel {...caption(panel47)}>
          <Stats
            size="s"
            items={[num(PRESTASI), panel47.of(num(BERPRESTASI), num(PELAPOR)), num(PELAPOR - BERPRESTASI)].map((value, i) => ({
              value, tone: [undefined, "main", "mute"][i], note: panel47.stats(share(BERPRESTASI, PELAPOR), share(PELAPOR - BERPRESTASI, PELAPOR))[i],
            }))}
          />
          <PanelNote>{panel47.text(num(skala.nasional), num(skala.internasional), num(skala.provinsi))}</PanelNote>
        </Panel>
      </Flow>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...caption(figure)} number={figure.number} source={figure.source}>
        <BarTable
          label={figure.title}
          head={figure.head}
          data={named(klaster, names)}
          columns={[
            { key: "total", title: figure.total(num(PRESTASI)), bar: true, format: num },
            { key: "rata", from: "median", title: figure.gap, ends: [{ name: figure.ends[0], tone: "main" }, { name: figure.ends[1], tone: "accent" }], bar: true, top: 6, axis: 3, format: (v) => num(v, 2), tick: num },
          ]}
          tip={(d) => [figure.tip(share(d.total, PRESTASI)), `${figure.ends[0]} ${num(d.median)}`, `${figure.ends[1]} ${num(d.rata, 2)}`]}
        />
      </Figure>
      <Flow>
        <Prose>{t.body1}</Prose>
        <Stamp
          text={t.stamp.text}
          sub={t.stamp.sub}
          note={t.stamp.note}
          facts={[num(satu("IOMS").rata, 2), num(satu("UKM").median, 1)].map((value, i) => ({ value, text: t.stamp.facts[i], tone: ["mute", "main"][i] }))}
        />
      </Flow>

      <Subheading>{t.heading2}</Subheading>
      <Flow><Prose>{t.body2}</Prose></Flow>
      <Panel {...caption(panel48)}>
          <Bars
            label={panel48.title}
            data={named(internal, panel48.names)}
            value="porsi"
            column
            above
            track="flat"
            trackTo={100}
            axis={2}
            axisFormat={(v) => pct(v, 0)}
            gap={18}
            mute={(d) => d.id !== "nol"}
            format={(v) => pct(v)}
          />
          <PanelNote>{panel48.text(num(selisih.lebih.n + selisih.kurang.n), share(selisih.lebih.n + selisih.kurang.n, PELAPOR), num(selisih.lebih.n), num(selisih.lebih.jumlah), num(selisih.kurang.n), num(selisih.kurang.jumlah))}</PanelNote>
      </Panel>
    </Section>
  );
}
