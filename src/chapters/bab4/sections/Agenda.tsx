import { karakter } from "@/assets/karakter";
import { Panel, Points } from "@/blocks/Panel";
import { Plan, Plans } from "@/blocks/Plan";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { sum } from "@/lib/scale";
import { dana } from "@/chapters/bab2/data";
import type { Klaster } from "@/chapters/klaster";
import { head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { aspek, JAWABAN, KRITIK, layanan, masukan, MENDADAK, nonBpptn, PELAPOR, perbaikan, REALISASI, skorKomunikasi, SWASTA, tema, TRANSISI } from "../data";
import type { Text } from "../text.id";

const of = <D extends { id: string }>(rows: readonly D[], id: D["id"]) => rows.find((d) => d.id === id)!;

/** 4.5 Lima usulan: apa langkahnya, siapa yang mengerjakan, temuan yang melatarinya, dan apa yang dipantau. */
export function Agenda({ t, f: { num, pct, share } }: SectionProps<Text["agenda"]>) {
  const kendala = (id: (typeof tema)[number]["id"]) => share(sum([...of(tema, id).klaster]), sum(JAWABAN));
  const kritik = (id: (typeof masukan)[number]["id"]) => share(of(masukan, id).kritik, KRITIK);
  const non = (id: Klaster) => { const d = of(dana, id); return d.bpptn ? share(d.non, d.non + d.bpptn) : pct(100, 0); };
  const n = {
    dampak: pct(SWASTA.dampak), mudah: pct(SWASTA.mudah), mitra: kendala("mitra"),
    omda: num(aspek.OMDA, 2), semua: num(aspek.semua, 2), transisi: num(TRANSISI),
    non: pct(nonBpptn.total), nonOmda: non("OMDA"), nonKomunitas: non("Komunitas"), fasilitas: num(of(layanan, "dana").skor, 2),
    komitmen: kendala("komitmen"), partisipasi: kendala("partisipasi"), sdm: kendala("sdm"), akademik: kendala("waktu"), realisasi: pct(REALISASI),
    informasi: kritik("informasi"), administrasi: kritik("administrasi"), mendadak: num(MENDADAK), pilihan: share(of(perbaikan, "administrasi").n, PELAPOR),
  };
  const plan = (key: keyof typeof t.items) => {
    const { title, who, act, why, watch } = t.items[key];
    return <Plan title={title} who={who} act={act} facts={[{ name: t.labels.why, text: why(n) }, { name: t.labels.watch, text: watch(n) }]} />;
  };

  return (
    <Section {...head(t)} art={karakter.atlet} seed={0.9}>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Subheading>{t.headings[0]}</Subheading>
      <Plans>{plan("jejaring")}{plan("dukungan")}</Plans>
      <Subheading>{t.headings[1]}</Subheading>
      <Plans>{plan("dana")}{plan("regenerasi")}</Plans>
      <Flow>
        <Subheading>{t.headings[2]}</Subheading>
        {plan("informasi")}
        <Panel title={t.score.title} note={t.score.note}>
          <Bars
            label={t.score.title}
            data={named(skorKomunikasi, t.score.names).map((d) => ({ ...d, value: d.skor }))}
            thickness={20}
            gap={10}
            trackTo={5}
            format={(v) => num(v, 2)}
          />
        </Panel>
      </Flow>
      <Flow>
        <Subheading>{t.heading4}</Subheading>
        <Prose>{t.body4}</Prose>
        <Panel title={t.focus.title}><Points items={t.focus.items} /></Panel>
      </Flow>
    </Section>
  );
}
