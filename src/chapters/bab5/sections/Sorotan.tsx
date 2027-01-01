import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Pair, Prose } from "@/blocks/Text";
import { Units } from "@/charts/Units";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { sum } from "@/lib/scale";
import { satu, skala, sorotan } from "../data";
import type { Text } from "../text.id";

const jumlah = (key: "internasional" | "kandidat") => sum(sorotan.map((d) => d[key]));

/** 5.3 Berapa capaian tingkat nasional dan internasional, dan klaster mana yang melaporkannya. */
export function Sorotan({ t, f: { num }, names }: SectionProps<Text["sorotan"]>) {
  const { figure, panel50 } = t;
  const [internasional, kandidat] = [jumlah("internasional"), jumlah("kandidat")];
  return (
    <Section {...head(t)} art={karakter.evaluator} seed={0.75}>
      <Panel {...caption(panel50)}>
        <Stats
          size="l"
          items={[num(skala.nasional), num(skala.internasional), panel50.of(num(sorotan[0].internasional), num(internasional)), num(kandidat)].map((value, i) => ({
            value, tone: [undefined, "main", "accent", "mute"][i], title: panel50.stats[i][0], note: panel50.stats[i][1],
          }))}
        />
        <PanelNote>{panel50.text}</PanelNote>
      </Panel>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Figure number={figure.number} title={figure.title} note={figure.note} legend={legend(figure.legend(num(internasional), num(kandidat - internasional)), "accent", "main", "mute")} source={figure.source}>
        <Units
          label={figure.title}
          rows
          down={2}
          narrow={3}
          data={named(sorotan, names).map((d) => {
            const { n } = satu(d.id);
            return {
              name: d.name,
              value: num(d.kandidat),
              note: figure.of(num(n)),
              parts: [{ n: d.internasional, tone: "accent" }, { n: d.kandidat - d.internasional, tone: "main" }, { n: n - d.kandidat, tone: "mute" }],
              tip: figure.tip(num(d.kandidat), num(n), num(d.internasional)),
            };
          })}
        />
      </Figure>
      <Pair>
        <Stamp {...t.stamp} facts={[]} />
        <Prose>{t.body}</Prose>
      </Pair>
    </Section>
  );
}
