import { karakter } from "@/assets/karakter";
import { Figure, Side } from "@/blocks/Figure";
import { Panel, PanelGroup } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Pair, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { caption, head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { sum } from "@/lib/scale";
import { GINI as GINI_DANA } from "../../bab2/data";
import { BERPRESTASI, bidang, GINI, JUARA, korelasi, PELAPOR, pencilan, peringkat, PRESTASI, sepuluh } from "../data";
import type { Text } from "../text.id";

const DESKRIPSI = sum(bidang.map((d) => d.n));
const signifikan = (d: { id: string }) => d.id === "pembanding";

/** 5.2 Seberapa terpusat prestasinya, di bidang apa, dan apa yang (tidak) berkaitan dengannya. */
export function Konsentrasi({ t, f: { num, pct, share } }: SectionProps<Text["konsentrasi"]>) {
  const { figure30, figure31, panel49, stamp } = t;
  const juara = peringkat[0].n + peringkat[1].n;
  const of = (n: number) => share(n, DESKRIPSI);
  const konteks = (d: (typeof korelasi)[number]) => (signifikan(d) ? figure31.reference : "kendali" in d ? figure31.controlled(num(d.kendali, 2)) : figure31.strength);
  const [rho, kekuatan, pembanding, status] = figure31.columns;
  return (
    <Section {...head(t)} art={karakter.kelautan} seed={0.45}>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Pair>
        <Panel {...caption(panel49)}>
          <Bars
            label={panel49.title}
            data={named(sepuluh, panel49.names)}
            value="porsi"
            names="top"
            sub={(d) => panel49.sub[d.id]}
            track="flat"
            trackTo={100}
            mute={(d) => d.id === "skor"}
            format={(v) => pct(v)}
          />
          <Stats
            size="s"
            items={[num(GINI, 2), share(PELAPOR - BERPRESTASI, PELAPOR)].map((value, i) => ({ value, tone: i ? "mute" : undefined, note: panel49.stats(num(GINI_DANA, 2))[i] }))}
          />
        </Panel>
        <Stamp
          text={stamp.text}
          sub={stamp.sub}
          facts={[{ value: num(pencilan.n), text: stamp.fact(share(pencilan.n, PRESTASI)), tone: "accent" }]}
          note={stamp.note(num(pencilan.n), num(pencilan.ajang), num(pencilan.nasional), num(pencilan.internasional), num(pencilan.skor))}
        />
      </Pair>

      <Subheading>{t.heading1}</Subheading>
      <Figure
        number={figure30.number}
        title={figure30.title}
        source={figure30.source}
        side={
          <Side
            wide
            title={figure30.groups[1]}
            facts={[{
              value: of(juara),
              text: figure30.lead(num(juara), num(DESKRIPSI)),
              chart: (
                <Bars
                  label={figure30.groups[1]}
                  data={named(peringkat, figure30.ranks)}
                  value="n"
                  column
                  thickness={18}
                  gap={11}
                  sub={(d) => (d.id === "juara" ? figure30.winners(JUARA.map((n) => num(n))) : "")}
                  hot={(d) => d.id === "medali"}
                  mute={(d) => d.id !== "juara"}
                  format={num}
                  show={(d) => of(d.n)}
                  tip={(d) => [of(d.n), figure30.tip(num(d.n))]}
                />
              ),
            }]}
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
      <Figure number={figure31.number} title={figure31.title} note={figure31.note} source={figure31.source}>
        <BarTable
          label={figure31.title}
          head={figure31.head}
          data={named(korelasi, figure31.names)}
          columns={[
            { key: "rho", title: rho, format: (v) => num(v, 2), keep: true, strong: true },
            { key: "rho", title: kekuatan, bar: true, bare: true, track: true, top: 1, format: (v) => num(v, 2), aside: (d) => `${konteks(d)}, ${figure31.significant[+signifikan(d)].toLowerCase()}` },
            { key: "rho", title: pembanding, format: num, text: konteks },
            { key: "rho", title: status, format: num, text: (d) => figure31.significant[+signifikan(d)], keep: true },
          ]}
          mute={(d) => !signifikan(d)}
          tip={(d) => [`ρ = ${num(d.rho, 2)}`, figure31.significant[+signifikan(d)], konteks(d)]}
        />
      </Figure>
      <Flow><Prose>{t.body2}</Prose></Flow>
    </Section>
  );
}
