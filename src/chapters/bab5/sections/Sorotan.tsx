import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Pair, Prose } from "@/blocks/Text";
import { BarTable } from "@/charts/BarTable";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { sum } from "@/lib/scale";
import { skala, sorotan } from "../data";
import type { Text } from "../text.id";

type Baris = (typeof sorotan)[number];
const jumlah = (key: "internasional" | "kandidat") => sum(sorotan.map((d) => d[key]));

/** 5.3 Berapa capaian tingkat nasional dan internasional, dan klaster mana yang melaporkannya. */
export function Sorotan({ t, f: { num, share }, names }: SectionProps<Text["sorotan"]>) {
  const { figure, panel50 } = t;
  const [internasional, kandidat] = [jumlah("internasional"), jumlah("kandidat")];
  const columns = figure.columns(num(internasional), num(kandidat));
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
      <Figure number={figure.number} title={figure.title} legend={legend(figure.legend, "accent", "main", "mute")} source={figure.source}>
        <BarTable
          label={figure.title}
          head={figure.head}
          data={named(sorotan, names)}
          columns={(["internasional", "kandidat"] as const).map((key, i) => ({
            key, title: columns[i], bar: true, track: true, top: [6, 10][i], axis: [3, 2][i], format: num, note: (d: Baris) => (d[key] ? `(${share(d[key], jumlah(key))})` : ""), hot: (d: Baris) => d.id === "UKM",
          }))}
          mute={(d) => !["UKM", "Komunitas", "Wilayah"].includes(d.id)}
        />
      </Figure>
      <Pair>
        <Stamp {...t.stamp} facts={[]} />
        <Prose>{t.body}</Prose>
      </Pair>
    </Section>
  );
}
