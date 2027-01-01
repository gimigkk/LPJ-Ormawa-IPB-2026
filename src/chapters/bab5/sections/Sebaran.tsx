import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Skyline } from "@/charts/Skyline";
import { Units } from "@/charts/Units";
import { caption, head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { BERPRESTASI, internal, jajaran, klaster, PELAPOR, PRESTASI, satu, selisih, skala } from "../data";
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
        <Skyline
          label={figure.title}
          data={named(klaster, names).toSorted((a, b) => b.total - a.total).map((d, i) => {
            const nihil = d.n - jajaran[d.id].length;
            return {
              name: d.name,
              values: jajaran[d.id],
              total: num(d.total),
              facts: [num(d.rata, 2), num(d.median), figure.of(num(nihil), num(d.n))].map((value, k): [string, string] => [figure.facts[k], value]),
              peak: i < 2 ? figure.peak : undefined,
              tip: [figure.tip(share(d.total, PRESTASI))],
            };
          })}
          format={num}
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
        <Units
          label={panel48.title}
          side
          down={5}
          narrow={10}
          data={named(internal, panel48.names).map((d) => {
            const n = Math.round(d.porsi);
            return { name: d.name, value: pct(d.porsi), parts: [{ n, tone: "main" }, { n: 100 - n, tone: "mute" }], tip: [panel48.tip(pct(d.porsi))] };
          })}
        />
        <PanelNote>{panel48.text(num(selisih.lebih.n + selisih.kurang.n), share(selisih.lebih.n + selisih.kurang.n, PELAPOR), num(selisih.lebih.n), num(selisih.lebih.jumlah), num(selisih.kurang.n), num(selisih.kurang.jumlah))}</PanelNote>
      </Panel>
    </Section>
  );
}
