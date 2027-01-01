import { karakter } from "@/assets/karakter";
import ombak from "@/assets/perangko/ombak.webp";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelGroup, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Legend } from "@/charts/Legend";
import { Mirror } from "@/charts/Mirror";
import { Units } from "@/charts/Units";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { manfaat, PELAPOR, pilihan, semua, tertinggi, tujuan } from "../data";
import type { Text } from "../text.id";

/** 3.3 Manfaatnya dirasakan, tetapi mitra yang paling berdampak bukan yang paling mudah diajak. */
export function Manfaat({ t, partners, f: { num, pct, share }, names }: SectionProps<Text["manfaat"]> & { partners: Text["partners"] }) {
  const mitra = named(pilihan, partners);
  const sama = sum(pilihan.map((d) => d.sama));
  const swasta = pilihan[0];
  const terbanyak = { dampak: Math.max(...pilihan.map((d) => d.dampak)), mudah: Math.max(...pilihan.map((d) => d.mudah)) };

  return (
    <Section {...head(t)} art={karakter.agro} seed={0.85}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Panel
          {...caption(t.panel33)}
          seed={0.1}
          foot={{ items: [tertinggi.wawasan, tertinggi.program].map((n, i) => ({ value: share(n, PELAPOR), note: t.panel33.foot[i] })) }}
        >
          <Stats
            size="s"
            items={[
              { value: num(semua.indeks, 2), note: t.panel33.index, tone: "main" },
              { value: num(semua.wawasan, 2), note: t.panel33.scores[0], tone: "mute" },
              { value: num(semua.program, 2), note: t.panel33.scores[1], tone: "mute" },
            ]}
          />
          <PanelGroup title={t.panel33.group}>
            <Bars
              label={t.panel33.group}
              data={named(manfaat, names).map((d) => ({ ...d, value: d.indeks }))}
              thickness={18}
              gap={10}
              trackTo={5}
              mute={(d) => d.id !== "OMDA"}
              format={(v) => num(v, 2)}
              tip={(d) => [`${t.panel33.index} ${num(d.indeks, 2)}`, `${t.panel33.scores[0]} ${num(d.wawasan, 2)}`, `${t.panel33.scores[1]} ${num(d.program, 2)}`]}
            />
          </PanelGroup>
        </Panel>
      </Flow>
      <Flow>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel34)} seed={0.9}>
          <Bars
            label={t.panel34.title}
            data={named(tujuan, t.panel34.names).map((d) => ({ ...d, value: (d.n / PELAPOR) * 100 }))}
            names="top"
            thickness={18}
            gap={14}
            track="flat"
            trackTo={100}
            mute={(d) => d.value < 50}
            format={(v) => pct(v)}
            tip={(d) => [pct(d.value), t.panel34.tip(num(d.n))]}
          />
        </Panel>
      </Flow>
      <Stamp wide {...t.stamps[0]} photo={ombak} />

      <Subheading>{t.heading2}</Subheading>
      <Figure {...t.figure} legend={legend(t.figure.legend, "main", "mute")}>
        <Mirror
          label={t.figure.title}
          sides={t.figure.sides}
          data={mitra.map((d) => ({
            name: d.name,
            values: [(d.dampak / PELAPOR) * 100, (d.mudah / PELAPOR) * 100],
            hot: [d.dampak === terbanyak.dampak, d.mudah === terbanyak.mudah],
            tip: t.figure.gap(num((Math.abs(d.dampak - d.mudah) / PELAPOR) * 100, 1)),
          }))}
          format={(v) => pct(v)}
        />
      </Figure>
      <Flow>
        <Prose>{t.body2}</Prose>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
        <Panel {...caption(t.panel35)}>
          <Units
            label={t.panel35.title}
            down={2}
            narrow={2}
            data={mitra.filter((d) => d.dampak > 1).map((d) => ({
              name: d.name, value: num(d.sama), note: t.panel35.of(d.dampak),
              parts: [{ n: d.sama, tone: "main" }, { n: d.dampak - d.sama, tone: "mute" }], tip: t.panel35.tip(d.sama, d.dampak),
            }))}
          />
          <Legend items={legend(t.panel35.legend, "main", "mute")} />
          <PanelNote>{t.panel35.same(num(sama), share(sama, PELAPOR))}</PanelNote>
        </Panel>
      </Flow>
      <Stamp wide {...t.stamps[1]} seed={0.15} figure={{ value: num(swasta.dampak / swasta.mudah, 1), unit: t.stamps[1].unit! }} />
    </Section>
  );
}
