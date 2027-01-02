import { karakter } from "@/assets/karakter";
import { logo } from "@/assets/ormawa";
import pesawat from "@/assets/perangko/pesawat.svg";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelHalves, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Leaders } from "@/charts/Leaders";
import { Legend } from "@/charts/Legend";
import { Slots } from "@/charts/Slots";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { bentuk, ormawa, orientasi, orientasiKlaster } from "../data";
import type { Text } from "../text.id";

const KEDUA = ["kompetensi", "kepemimpinan"];
/** Panel 19. */
const DUA = ["fisema", "fapet"] as const;
/** Warna peringkat 1, 2, dan 3: makin tinggi makin tua. */
const PERINGKAT = ["step4", "step2", "step1"];

/** 2.3 Arah kegiatannya, siapa penyumbang terbanyak, dan bentuknya. */
export function Ragam({ t, orgs, f: { num, pct, share }, names }: SectionProps<Text["ragam"]> & { orgs: Text["orgs"] }) {
  const kegiatan = sum(orientasi.map((d) => d.n));
  const who = { ...ormawa, ...orgs, ...t.figure10.short };
  const kategori = named(orientasi, t.names);
  const wilayah = orientasiKlaster.find((d) => d.id === "Wilayah")!.total;
  const klaster = [
    { name: t.panel18.all, kompetensi: orientasi[0].n, kepemimpinan: orientasi[1].n, total: kegiatan },
    ...named(orientasiKlaster, names),
  ].map((d) => ({ ...d, kedua: d.kompetensi + d.kepemimpinan, lain: d.total - d.kompetensi - d.kepemimpinan }));

  return (
    <Section
      {...head(t)}
      art={karakter.evaluator}
      seed={0.2}
      figure={
        <Figure bare {...t.figure} legend={legend(t.figure.legend, "main", "mute")}>
          <Bars
            label={t.figure.title}
            data={kategori.map((d) => ({ ...d, value: (d.n / kegiatan) * 100 }))}
            axis={4}
            mute={(d) => !KEDUA.includes(d.id)}
            format={(v) => pct(v)}
            axisFormat={(v) => pct(v, 0)}
            note={(d) => `(${num(d.n)})`}
            tip={(d) => [pct(d.value), t.figure.tip(num(d.n))]}
          />
        </Figure>
      }
    >
      <Flow>
        <Prose>{t.intro}</Prose>
        <Panel {...caption(t.panel18)}>
          <Bars
            label={t.panel18.title}
            data={klaster}
            series={[
              { key: "kompetensi", name: t.panel18.series[0], tone: "step4" },
              { key: "kepemimpinan", name: t.panel18.series[1], tone: "step2" },
              { key: "lain", name: t.panel18.series[2], tone: "mute" },
            ]}
            thickness={24}
            gap={8}
            format={num}
            inside={(d, key) => pct((d[key as "lain"] / d.total) * 100, 0)}
            rail={(d) => share(d.kedua, d.total)}
            tip={(d) => [
              ...(["kompetensi", "kepemimpinan", "lain"] as const).map((key, i) => `${t.panel18.series[i]} ${share(d[key], d.total)}`),
              t.panel18.tip(num(d.total)),
            ]}
          />
          <Legend items={legend(t.panel18.series, "step4", "step2", "mute")} />
        </Panel>
      </Flow>

      <Stamp wide {...t.stamps[0]} seed={0.45} art={{ ...karakter.agro, tall: 1.34, right: 17 }} />

      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure10}>
        <Leaders
          label={t.figure10.title}
          data={kategori.map((d) => ({ name: d.name, note: t.figure10.sub(num(d.n)), top: d.top.map(([org, value]) => ({ name: who[org], value, logo: logo[org] })) }))}
          format={num}
          tip={(group, value, rank) => t.figure10.tip(group, num(value), rank)}
        />
      </Figure>
      <Flow>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel19)}>
          <Slots
            label={t.panel19.title}
            data={DUA.map((id) => {
              const slots = kategori.map((k) => {
                const at = k.top.findIndex(([org]) => org === id);
                return { name: k.name, tone: PERINGKAT[at], text: t.panel19.place[at], tip: at < 0 ? t.panel19.none : t.panel19.tip(num(k.top[at][1]), at + 1) };
              });
              const masuk = slots.filter((s) => s.tone);
              return { name: ormawa[id], logo: logo[id], sub: masuk.map((s) => s.name).join(", "), value: `${masuk.length}/${slots.length}`, slots };
            })}
          />
        </Panel>
      </Flow>
      <Subheading>{t.heading2}</Subheading>
      <Flow>
        <Prose>{t.body2}</Prose>
        <Stamp {...t.stamps[1]} seed={0.8} art={{ src: pesawat, tall: 0.84, right: 4 }} />
      </Flow>
      <Panel {...caption(t.panel20)} seed={0.7}>
        <PanelHalves>
          {[bentuk.slice(0, 8), bentuk.slice(8)].map((half, k) => (
            <Bars
              key={k}
              label={t.panel20.title}
              data={named(half, t.panel20.names)}
              value="n"
              thickness={14}
              gap={6}
              track="flat"
              trackTo={bentuk[0].n}
              mute={(d) => d.n < bentuk[2].n}
              format={num}
              rail={(d) => num(d.n)}
              tip={(d) => [num(d.n), t.panel20.tip(share(d.n, kegiatan))]}
            />
          ))}
        </PanelHalves>
        <PanelNote>{t.panel20.wilayah(share(wilayah, kegiatan))}</PanelNote>
      </Panel>
    </Section>
  );
}
