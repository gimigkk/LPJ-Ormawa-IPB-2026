import { karakter } from "@/assets/karakter";
import { Figure, Side } from "@/blocks/Figure";
import { Panel, PanelGroup, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Spectrum } from "@/charts/Spectrum";
import { Units } from "@/charts/Units";
import { caption, head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { sum } from "@/lib/scale";
import { GINI as GINI_DANA } from "../../bab2/data";
import { BERPRESTASI, bidang, GINI, JUARA, korelasi, PELAPOR, pencilan, peringkat, PRESTASI, sepuluh } from "../data";
import type { Text } from "../text.id";

const DESKRIPSI = sum(bidang.map((d) => d.n));

/** 5.2 Seberapa terpusat prestasinya, di bidang apa, dan apa yang (tidak) berkaitan dengannya. */
export function Konsentrasi({ t, f: { num, pct, share } }: SectionProps<Text["konsentrasi"]>) {
  const { figure30, figure31, panel49, stamp } = t;
  const of = (n: number) => share(n, DESKRIPSI);
  const ranks = named(peringkat, figure30.ranks);
  const [juara, lain] = [ranks.slice(0, 2), ranks.slice(2)];
  const kaitan = named(korelasi, figure31.names).toSorted((a, b) => a.rho - b.rho);
  return (
    <Section {...head(t)} art={karakter.kelautan} seed={0.45}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Panel {...caption(panel49)}>
          <Units
            label={panel49.title}
            down={6}
            narrow={8}
            slim={13}
            data={[[sepuluh.n, PELAPOR], [sepuluh.prestasi, PRESTASI]].map(([n, all], i) => ({
              name: panel49.names(num(sepuluh.n), num(sepuluh.prestasi))[i],
              sub: panel49.sub(num(PELAPOR), num(PRESTASI))[i],
              value: share(n, all),
              parts: [{ n, tone: "main" }, { n: all - n, tone: "mute" }],
            }))}
          />
          <Stats
            size="s"
            items={[num(GINI, 2), share(PELAPOR - BERPRESTASI, PELAPOR)].map((value, i) => ({ value, tone: i ? "mute" : undefined, note: panel49.stats(num(GINI_DANA, 2))[i] }))}
          />
          <PanelNote>{panel49.weighted(pct(sepuluh.skor))}</PanelNote>
        </Panel>
      </Flow>
      <Stamp
        wide
        text={stamp.text}
        sub={stamp.sub}
        note={stamp.note(share(pencilan.n, PRESTASI), num(pencilan.n), num(pencilan.ajang), num(pencilan.nasional), num(pencilan.internasional), num(pencilan.skor))}
        figure={{ value: num(pencilan.n), unit: stamp.unit }}
        seed={0.6}
      />

      <Subheading>{t.heading1}</Subheading>
      <Figure
        number={figure30.number}
        title={figure30.title}
        source={figure30.source}
        side={
          <Side
            wide
            title={figure30.groups[1]}
            facts={[juara, lain].map((list, i) => {
              const n = sum(list.map((d) => d.n));
              return {
                value: of(n),
                text: i ? figure30.rest : figure30.lead(num(n), num(DESKRIPSI)),
                chart: (
                  <Bars
                    label={figure30.groups[1]}
                    data={list}
                    value="n"
                    column
                    thickness={18}
                    gap={11}
                    trackTo={juara[0].n}
                    sub={(d) => (d.id === "juara" ? figure30.winners(JUARA.map((n) => num(n))) : "")}
                    mute={() => !!i}
                    format={num}
                    show={(d) => of(d.n)}
                    tip={(d) => [of(d.n), figure30.tip(num(d.n))]}
                  />
                ),
              };
            })}
          />
        }
      >
        <PanelGroup title={figure30.groups[0]}>
          <Bars
            label={figure30.groups[0]}
            data={named(bidang, figure30.fields)}
            value="n"
            axis={4}
            gap={17}
            mute={(d) => d.id !== "akademik"}
            format={num}
            note={(d) => `(${of(d.n)})`}
            tip={(d) => [of(d.n), figure30.tip(num(d.n))]}
          />
        </PanelGroup>
      </Figure>
      <Flow><Prose>{t.body1}</Prose></Flow>

      <Subheading>{t.heading2}</Subheading>
      <Figure number={figure31.number} title={figure31.title} source={figure31.source}>
        <Spectrum
          label={figure31.title}
          ends={figure31.ends}
          groups={[kaitan.filter((d) => d.id !== "pembanding"), kaitan.filter((d) => d.id === "pembanding")].map((rows, i) => ({
            title: figure31.groups[i][0],
            note: figure31.groups[i][1],
            mute: !!i,
            rows: rows.map((d) => ({ name: d.name, value: d.rho, tip: [`ρ = ${num(d.rho, 2)}`, ..."kendali" in d ? [figure31.controlled(num(d.kendali, 2))] : []] })),
          }))}
          format={(v) => num(v, 2)}
        />
      </Figure>
      <Flow><Prose>{t.body2}</Prose></Flow>
    </Section>
  );
}
