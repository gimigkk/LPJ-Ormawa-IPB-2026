import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelGroup, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Stats } from "@/blocks/Stats";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { Facets } from "@/charts/Facets";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { aspek, BATAS, faktor, indikator, KLASTER, PEMBANDING, pendanaan, skorKomunikasi } from "../data";
import type { Text } from "../text.id";

const pelapor = (id: string) => pendanaan.find((d) => d.id === id)!.n;

/** 4.4 Klaster mana yang paling tertinggal, di ukuran apa saja. */
export function Kesenjangan({ t, faktor: nama, f: { num, pct }, names }: SectionProps<Text["kesenjangan"]> & { faktor: Text["faktor"] }) {
  const terendah = indikator.filter((d) => Math.min(...d.nilai) === d.nilai[PEMBANDING.indexOf("OMDA")]).length;
  const dibawah = named(faktor, nama)
    .flatMap((d) => d.klaster.flatMap((value, k) => (value < BATAS ? [{ id: KLASTER[k], name: names[KLASTER[k]], faktor: d.name, value }] : [])))
    .sort((a, b) => a.value - b.value);
  return (
    <Section {...head(t)} art={karakter.media} seed={0.7}>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Panel {...caption(t.panel45)}>
        <Facets
          label={t.panel45.title}
          cols={PEMBANDING.map((id) => ({ name: names[id], hot: id === "OMDA" }))}
          data={named(indikator, t.panel45.names).map(({ name, unit, nilai }) => ({ name, values: nilai, ...(unit === "skor" ? { top: 5, format: (v: number) => num(v, 2) } : { top: 100, format: (v: number) => pct(v) }) }))}
        />
        <PanelNote>{t.panel45.source}</PanelNote>
      </Panel>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure} legend={legend(t.figure.legend, "main", "mute")}>
        <BarTable
          label={t.figure.title}
          data={dibawah}
          head={t.figure.head}
          lead={{ title: t.figure.lead, text: (d) => d.faktor }}
          columns={[{ key: "value", title: t.figure.column, bar: true, top: 5, format: (v) => num(v, 2) }]}
          mute={(d) => d.id !== "OMDA"}
          tip={(d) => [d.faktor, num(d.value, 2)]}
        />
      </Figure>
      <Flow><Prose>{t.body1}</Prose></Flow>
      <Stamp wide text={t.stamp.text} note={t.stamp.note} seed={0.45} figure={{ value: `${terendah}/${indikator.length}`, unit: t.stamp.unit }} />

      <Flow>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.panel46)}>
          <Stats
            size="s"
            items={[
              { value: num(aspek.semua, 2), note: t.panel46.all, tone: "mute" },
              { value: num(aspek.OMDA, 2), note: names.OMDA, tone: "main" },
              { value: num(aspek.Pusat, 2), note: t.panel46.few(names.Pusat, pelapor("Pusat")), tone: "mute" },
            ]}
          />
          <PanelGroup title={t.panel46.group}>
            <Bars
              label={t.panel46.group}
              data={named(skorKomunikasi, t.panel46.names).map((d) => ({ ...d, value: d.skor }))}
              thickness={18}
              gap={10}
              trackTo={5}
              format={(v) => num(v, 2)}
            />
          </PanelGroup>
        </Panel>
      </Flow>
      <Subheading>{t.heading3}</Subheading>
      <Flow><Prose>{t.body3}</Prose></Flow>
    </Section>
  );
}
