import art from "@/assets/bab/bab-1.webp";
import { karakter } from "@/assets/karakter";
import { Closer } from "@/blocks/Closer";
import { Figure } from "@/blocks/Figure";
import { Opener, Summary } from "@/blocks/Opener";
import { Panel, PanelGroup, PanelHeading, PanelNote, Steps } from "@/blocks/Panel";
import { Section, type HeaderProps } from "@/blocks/Section";
import { Column, Columns, Prose, Quote, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { Donut } from "@/charts/Donut";
import { Legend } from "@/charts/Legend";
import { Range } from "@/charts/Range";
import { Changes, Units } from "@/charts/Units";
import { formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { sum } from "@/lib/scale";
import type { ChapterModule } from "../types";
import { bidang, fakultas, kepengurusan, klaster, lintas, PELAPOR, perubahan, POSISI, semua, tahun, TERDAFTAR } from "./data";
import id, { type Text } from "./text.id";

const texts: Partial<Record<Lang, Text>> = { id };

const head = ({ number, title, headline, note }: HeaderProps) => ({ number, title, headline, note });
const caption = ({ number, title, note }: { number: string; title: string; note?: string }) => ({ number, title, note });
const find = (name: string) => klaster.find((k) => k.name === name)!;
/** Prioritas pendampingan: paling banyak separuhnya melapor. */
const priority = (k: { lapor: number; total: number }) => k.lapor / k.total <= 0.5;
const legend = (names: string[], ...tones: string[]) => names.map((name, i) => ({ name, tone: tones[i] }));

/** Susunan Bab 1, sama untuk semua bahasa. Kata-katanya di text.*.ts, angkanya di data.ts. */
function Bab1({ lang }: { lang: Lang }) {
  const t = texts[lang]!;
  const { num, pct, signed } = formatter(lang);
  const share = (n: number, of: number, digits?: number) => pct((n / of) * 100, digits);
  const growth = (k: { total: number; prev?: number }) => signed(k.total - k.prev!);
  const growthPct = (k: { total: number; prev?: number }) => `${signed((k.total / k.prev! - 1) * 100, 1)}%`;

  const { ringkasan, jumlah, komposisi, skala, lintas: antar, cakupan } = t;
  const [omda, komunitas, wilayah] = ["OMDA", "Komunitas", "Wilayah"].map(find);
  const belum = TERDAFTAR - PELAPOR;
  const tigaBidang = sum(bidang.map((b) => b.ukm + b.komunitas));
  /** Panel 7: dari tiap klaster, berapa yang bergerak di tiga bidang teratas. */
  const minat = [{ name: "UKM", n: sum(bidang.map((b) => b.ukm)) }, { name: "Komunitas", n: sum(bidang.map((b) => b.komunitas)) }]
    .map((d) => ({ ...d, of: kepengurusan.find((k) => k.name === d.name)!.n }));
  const peminat = sum(minat.map((d) => d.of));
  const lintasTotal = sum(lintas.map((d) => d.n));
  const anggota = (name: string) => lintas.find((d) => d.name === name)!.n;

  return (
    <>
      <Opener art={art} focus="50% 74%" count={["01", "05"]} title={t.title} aside={t.aside} />

      <Summary
        title={ringkasan.title}
        text={ringkasan.text}
        stats={[num(TERDAFTAR), num(POSISI), share(PELAPOR, TERDAFTAR)].map((value, i) => ({ value, note: ringkasan.stats[i] }))}
      />
      <Columns>
        <Prose>{ringkasan.left}</Prose>
        <Prose>{ringkasan.right}</Prose>
      </Columns>
      <Quote>{ringkasan.quote}</Quote>

      {/* 1.1 */}
      <Section
        {...head(jumlah)}
        art={karakter.atlet}
        figure={
          <Figure bare {...jumlah.figure} legend={legend(jumlah.figure.legend, "main", "mute")}>
            <Bars
              label={jumlah.figure.title}
              dir="v"
              height={300}
              data={tahun.map((d) => ({ ...d, value: d.lapor ?? d.total }))}
              track="dither"
              trackTo={(d) => d.total}
              axis={4}
              axisLabel={jumlah.figure.axis}
              sub={(d) => jumlah.figure.by[d.lapor ? 1 : 0]}
              format={num}
              show={(d) => num(d.total)}
              note={(d) => `(${share(d.total, TERDAFTAR, d.lapor ? 0 : 1)})`}
              callouts={(d) => (d.lapor ? [{ at: (d.lapor + d.total) / 2, tone: "mute", ...jumlah.figure.no }, { at: d.lapor / 2, ...jumlah.figure.yes }] : [])}
              tip={(d) => (d.lapor ? jumlah.figure.tipRoster : [jumlah.figure.tipSk(num(d.total))])}
            />
          </Figure>
        }
      >
        <Columns>
          <Column>
            <Prose>{jumlah.intro}</Prose>
            <Panel {...caption(jumlah.panel)}>
              <Changes
                label={jumlah.panel.title}
                data={perubahan}
                total={{ name: jumlah.panel.total, note: jumlah.panel.span(tahun[1].total, tahun[2].total) }}
                signed={signed}
                tip={(d) => jumlah.panel.tip(d.delta, signed(d.delta))}
              />
            </Panel>
          </Column>
          <Column>
            <Subheading>{jumlah.heading}</Subheading>
            <Prose>{jumlah.body}</Prose>
          </Column>
        </Columns>
      </Section>

      {/* 1.2 */}
      <Section
        {...head(komposisi)}
        art={karakter.budaya}
        seed={0.3}
        figure={
          <Figure bare {...komposisi.figure} legend={legend(komposisi.figure.legend, "main", "step4")}>
            <Bars
              label={komposisi.figure.title}
              data={klaster}
              value="total"
              axis={4}
              axisLabel={komposisi.figure.axis}
              format={num}
              note={(d) => `(${share(d.total, TERDAFTAR)})`}
              gain={(d) => (d.prev ? { text: komposisi.figure.gain(d.name, growth(d), growthPct(d)), tone: d.name === "Wilayah" ? "mute" : undefined } : undefined)}
              tip={(d) => komposisi.figure.tip(d.total, d.prev, d.prev ? growth(d) : undefined)}
            />
          </Figure>
        }
      >
        <Columns>
          <Column>
            <Prose>{komposisi.intro}</Prose>
            <Panel {...caption(komposisi.panel)}>
              <Units
                label={komposisi.panel.title}
                down={3}
                data={[komunitas, omda, wilayah].map((k) => ({
                  name: k.name,
                  sub: komposisi.panel.sub(k.prev!, k.total),
                  value: growth(k),
                  note: komposisi.panel.gain(k.name, growthPct(k)),
                  parts: [{ n: k.prev!, tone: "main" }, { n: k.total - k.prev!, tone: "accent" }],
                  tip: komposisi.figure.tip(k.total, k.prev, growth(k)),
                }))}
              />
              <Legend items={legend(komposisi.panel.legend, "main", "accent")} />
            </Panel>
          </Column>
          <Column>
            <Subheading>{komposisi.heading1}</Subheading>
            <Prose>{komposisi.body1}</Prose>
            <Subheading>{komposisi.heading2}</Subheading>
            <Prose>{komposisi.body2}</Prose>
          </Column>
        </Columns>
      </Section>

      {/* 1.3 */}
      <Section
        {...head(skala)}
        art={karakter.pusat}
        seed={0.55}
        figure={
          <Figure bare {...skala.figure} legend={legend(skala.figure.legend, "main", "accent")}>
            <BarTable
              label={skala.figure.title}
              data={kepengurusan}
              head={skala.figure.head}
              sub={(d) => `(n=${d.n})`}
              columns={[
                { key: "posisi", title: skala.figure.total[0], short: skala.figure.total[1], bar: true, format: num, note: (d) => `(${share(d.posisi, POSISI)})`, hot: (d) => d.name === "Wilayah" },
                { key: "rata", title: skala.figure.mean[0], short: skala.figure.mean[1], bar: true, weight: 1.35, format: (v) => num(v, 1), tag: (d) => (d.name === "Pusat" ? skala.figure.highest : d.name === "OMDA" ? skala.figure.lowest : undefined), hot: (d) => d.name === "OMDA" },
                { key: "median", title: skala.figure.median, format: (v) => num(v, v % 1 ? 1 : 0) },
                { key: "maks", title: skala.figure.max, format: num, hot: (d) => d.name === "Pusat" },
              ]}
              tip={(d) => skala.figure.tip(num(d.posisi), d.n, num(d.rata, 1), num(d.median, d.median % 1 ? 1 : 0), num(d.maks))}
            />
          </Figure>
        }
      >
        <Columns>
          <Column>
            <Prose>{skala.intro}</Prose>
            <Subheading>{skala.heading1}</Subheading>
            <Prose>{skala.body1}</Prose>
          </Column>
          <Column>
            <Subheading>{skala.heading2}</Subheading>
            <Prose>{skala.body2}</Prose>
            <Panel {...caption(skala.panel)}>
              <Range
                label={skala.panel.title}
                ends={[{ name: skala.panel.ends[0], tone: "main" }, { name: skala.panel.ends[1], tone: "accent" }]}
                data={[{ name: skala.panel.all, ...semua }, ...kepengurusan].map((d, i) => ({ name: d.name, from: d.median, to: d.rata, lead: !i }))}
                format={(v) => num(v, 1)}
                axisFormat={num}
              />
            </Panel>
          </Column>
        </Columns>
      </Section>

      {/* 1.4 */}
      <Section
        {...head(t.fakultas)}
        art={karakter.agro}
        seed={0.75}
        figure={
          <Figure bare {...t.fakultas.figure} legend={legend(t.fakultas.figure.legend, "main", "accent", "mute")}>
            <BarTable
              label={t.fakultas.figure.title}
              data={fakultas.map((d) => ({ ...d, name: t.fakultas.names[d.id] }))}
              dense
              strong={(d) => ["fahutan", "vokasi", "fkg"].includes(d.id)}
              mute={(d) => ["sps", "pku"].includes(d.id)}
              columns={[
                { key: "ormawa", title: t.fakultas.figure.count[0], short: t.fakultas.figure.count[1], bar: true, axis: 4, format: num, tag: (d) => (d.id === "fahutan" ? t.fakultas.figure.highest : d.id === "fkg" ? t.fakultas.figure.lowest : undefined), hot: (d) => d.id === "fkg" },
                { key: "posisi", title: t.fakultas.figure.seats[0], short: t.fakultas.figure.seats[1], bar: true, axis: 4, format: num, tag: (d) => (d.id === "vokasi" ? `(${pct(15.5)})` : undefined), hot: (d) => d.id === "vokasi" },
              ]}
              tip={(d) => t.fakultas.figure.tip(d.ormawa, num(d.posisi))}
            />
          </Figure>
        }
      >
        <Columns>
          <Column>
            <Prose>{t.fakultas.intro}</Prose>
            <Panel {...caption(t.fakultas.panel)}>
              {([["ormawa", "fahutan"], ["posisi", "vokasi"]] as const).map(([key, best]) => (
                <PanelGroup key={key} title={t.fakultas.panel.groups[key]}>
                  <Bars
                    label={t.fakultas.panel.groups[key]}
                    data={(["fahutan", "vokasi", "fkg"] as const).map((id) => ({ ...fakultas.find((d) => d.id === id)!, name: t.fakultas.panel.names[id] }))}
                    value={key}
                    thickness={22}
                    gap={8}
                    hot={(d) => d.id === best}
                    gain={(d) => (d.id === best ? { text: t.fakultas.panel.best[key], tone: "accent" } : undefined)}
                    note={(d) => (d.id === "fkg" ? t.fakultas.panel.least : "")}
                    format={num}
                    tip={(d) => [t.fakultas.names[d.id], ...t.fakultas.figure.tip(d.ormawa, num(d.posisi))]}
                  />
                </PanelGroup>
              ))}
            </Panel>
          </Column>
          <Column>
            <Subheading>{t.fakultas.heading}</Subheading>
            <Prose>{t.fakultas.body}</Prose>
          </Column>
        </Columns>
      </Section>

      {/* 1.5 */}
      <Section {...head(antar)} art={karakter.kelautan} seed={0.9}>
        <Columns>
          <Column>
            <Prose>{antar.intro}</Prose>
            <Panel {...caption(antar.panel5)}>
              <Donut
                label={antar.panel5.title}
                center={{ value: share(lintasTotal, PELAPOR), label: antar.panel5.center }}
                data={[
                  { name: "UKM", value: anggota("UKM"), tone: "step4" },
                  { name: "OMDA", value: anggota("OMDA"), tone: "step2" },
                  { name: antar.panel5.other, value: lintasTotal - anggota("UKM") - anggota("OMDA"), tone: "step1" },
                  { name: antar.panel5.none, value: PELAPOR - lintasTotal, tone: "mute" },
                ]}
                format={num}
                tip={(d, part) => [antar.panel5.tip(d.value, PELAPOR), pct(part * 100)]}
              />
            </Panel>
          </Column>
          <Panel
            number={antar.panel6.number}
            title={antar.panel6.title}
            note={antar.panel6.note}
            seed={0.9}
          >
            <Bars
              label={antar.panel6.title}
              data={lintas.map((d) => ({ ...d, value: (d.n / d.of) * 100 }))}
              thickness={18}
              gap={12}
              track="flat"
              trackTo={100}
              format={(v) => pct(v, 0)}
              rail={(d) => pct(d.value, 0)}
              sub={(d) => `${d.n}/${d.of}`}
              tip={(d) => antar.panel6.tip(d.n, d.of)}
            />
          </Panel>
        </Columns>
        <Subheading>{antar.heading}</Subheading>
        <Columns>
          <Column>
            <Prose>{antar.body}</Prose>
            <Panel
              number={antar.panel7.number}
              title={antar.panel7.title}
              note={antar.panel7.note}
              seed={0.4}
            >
              <Bars
                label={antar.panel7.title}
                data={minat.map((d) => ({ ...d, value: (d.n / d.of) * 100 }))}
                names="top"
                track="flat"
                trackTo={100}
                thickness={18}
                gap={14}
                format={(v) => pct(v)}
                sub={(d) => antar.panel7.sub(d.n, d.of)}
                tip={(d) => [antar.panel7.sub(d.n, d.of)]}
              />
            </Panel>
          </Column>
          <Panel
            number={antar.panel8.number}
            title={antar.panel8.title}
            note={antar.panel8.note}
            seed={0.15}
            foot={{ lead: antar.panel8.foot, items: [{ value: `${tigaBidang} / ${peminat}` }] }}
          >
            <Bars
              label={antar.panel8.title}
              data={bidang.map((b, i) => ({ ...b, name: `${i + 1}. ${antar.panel8.names[b.id]}`, value: b.ukm + b.komunitas }))}
              names="top"
              track="flat"
              thickness={20}
              gap={18}
              format={num}
              sub={(d) => antar.panel8.sub(d.ukm, d.komunitas).join(" · ")}
              tip={(d) => antar.panel8.sub(d.ukm, d.komunitas)}
            />
          </Panel>
        </Columns>
      </Section>

      {/* 1.6 */}
      <Section {...head(cakupan)} art={karakter.media} seed={0.15}>
        <Columns>
          <Prose>{cakupan.intro}</Prose>
          <Panel {...caption(cakupan.panel9)}>
            <Units
              label={cakupan.panel9.title}
              side
              down={10}
              data={[{ name: cakupan.panel9.yes, n: PELAPOR, tone: "main" }, { name: cakupan.panel9.no, n: belum, tone: "mute" }].map(({ name, n, tone }) => ({
                name, value: num(n), note: share(n, TERDAFTAR), parts: [{ n, tone }], tip: [cakupan.panel9.tip(share(n, TERDAFTAR))],
              }))}
            />
          </Panel>
        </Columns>

        <Subheading>{cakupan.heading1}</Subheading>
        <Figure {...cakupan.figure} legend={legend(cakupan.figure.legend, "main", "mute", "accent")}>
          <Bars
            label={cakupan.figure.title}
            data={klaster.map((d) => ({ ...d, value: (d.lapor / d.total) * 100 })).sort((a, b) => b.value - a.value || b.total - a.total)}
            track="dither"
            trackTo={100}
            axis={4}
            axisLabel={cakupan.figure.axis}
            hot={priority}
            format={(v) => pct(v)}
            axisFormat={(v) => pct(v, 0)}
            note={(d) => `(${d.lapor}/${d.total})`}
            gain={(d) => (d.name === "OMDA" ? { text: cakupan.figure.gain, tone: "accent" } : undefined)}
            tip={(d) => cakupan.figure.tip(d.lapor, d.total)}
          />
        </Figure>
        <Columns>
          <Prose>{cakupan.body1}</Prose>
          <Panel {...caption(cakupan.panel10)}>
            <Units
              label={cakupan.panel10.title}
              side
              down={4}
              data={[
                { name: "Komunitas", n: komunitas.total - komunitas.lapor, tone: "accent" },
                { name: "OMDA", n: omda.total - omda.lapor, tone: "accent2" },
              ].concat({ name: cakupan.panel10.other, n: belum - sum([komunitas, omda].map((k) => k.total - k.lapor)), tone: "mute" })
                .map(({ name, n, tone }) => ({ name, value: num(n), note: share(n, belum), parts: [{ n, tone }], tip: cakupan.panel10.tip(n, share(n, belum)) }))}
            />
          </Panel>
        </Columns>

        <Subheading>{cakupan.heading2}</Subheading>
        <Columns>
          <Prose>{cakupan.body2}</Prose>
          <Panel
            number={cakupan.panel11.number}
            title={cakupan.panel11.title}
            note={cakupan.panel11.note}
            seed={0.35}
            foot={{ lead: cakupan.panel11.foot, items: [{ value: cakupan.panel11.next }] }}
          >
            <Bars
              label={cakupan.panel11.title}
              names="top"
              track="flat"
              trackTo={100}
              thickness={18}
              gap={14}
              data={[omda, komunitas].map((d) => ({ ...d, value: (d.lapor / d.total) * 100 }))}
              hot={priority}
              format={(v) => pct(v)}
              rail={(d) => cakupan.panel11.rail[d.name]}
              tip={(d) => cakupan.figure.tip(d.lapor, d.total)}
            />
            <PanelNote>{cakupan.panel11.text}</PanelNote>
            <PanelHeading>{cakupan.panel11.heading}</PanelHeading>
            <Steps items={cakupan.panel11.steps} />
          </Panel>
        </Columns>

        <Subheading>{cakupan.heading3}</Subheading>
        <Columns>
          <Prose>{cakupan.body3}</Prose>
          <Panel
            number={cakupan.panel12.number}
            title={cakupan.panel12.title}
            note={cakupan.panel12.note}
            seed={0.8}
            foot={{ lead: cakupan.panel12.foot, items: [{ value: cakupan.panel12.differ }] }}
          >
            <Bars
              label={cakupan.panel12.title}
              data={[TERDAFTAR, PELAPOR].map((value, i) => ({ ...cakupan.panel12.sources[i], value }))}
              names="top"
              track="flat"
              trackTo={TERDAFTAR}
              thickness={18}
              gap={14}
              format={num}
              sub={(d) => d.use}
              tip={(d) => [d.use]}
            />
          </Panel>
        </Columns>
      </Section>

      <Closer
        title={t.closer.title}
        text={t.closer.text}
        stats={[{ value: num(PELAPOR), note: t.closer.stats[0] }, { value: num(POSISI), note: t.closer.stats[1] }, t.closer.next]}
      />
    </>
  );
}

const bab1: ChapterModule = {
  Page: Bab1,
  description: (lang) => texts[lang]!.ringkasan.text,
  sections: (lang) => {
    const t = texts[lang]!;
    return [t.jumlah, t.komposisi, t.skala, t.fakultas, t.lintas, t.cakupan].map(({ number, title }) => ({ number, title }));
  },
};
export default bab1;
