import { foto } from "@/assets/foto/bab-5";
import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Profile, ProfileList } from "@/blocks/Profile";
import { Section } from "@/blocks/Section";
import { Flow, Pair, Prose } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Donut } from "@/charts/Donut";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { sum } from "@/lib/scale";
import { PENGISI_PROGRAM, pilar, profil, SDG } from "../data";
import type { Text } from "../text.id";

const PROGRAM = sum(pilar.map((d) => d.n));
const anchor = (id: string) => `profil-${id}`;

/** 5.4 Program uniknya menurut pilar, lalu satu contoh praktik baik dari tiap pilar. */
export function Unggulan({ t, f: { num, pct, share } }: SectionProps<Text["unggulan"]>) {
  const { figure, panel51 } = t;
  const isi = profil.map((d) => ({ ...t.profil[d.id], photo: { ...foto[d.id], ...t.profil[d.id].photo }, id: anchor(d.id), kind: t.names[d.id], unit: t.units[d.id], goals: d.sdg, icons: d.ikon, angka: t.profil[d.id].facts.map((_, k) => (k in d.angka ? num(d.angka[k]!) : t.date)) }));
  return (
    <Section
      {...head(t)}
      art={karakter.agro}
      seed={0.3}
      figure={
        <Figure bare {...figure} legend={legend(figure.legend, "main", "mute", "accent")}>
          <Bars
            label={figure.title}
            data={named(pilar, t.names)}
            value="n"
            axis={4}
            track="flat"
            trackTo={1000}
            hot={(d) => d.id === "kompetisi"}
            mute={(d) => d.id === "publikasi"}
            format={num}
            note={(d) => `(${share(d.n, PROGRAM)})`}
            tip={(d) => [share(d.n, PROGRAM), figure.tip(num(d.n))]}
          />
        </Figure>
      }
    >
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Pair>
        <Panel {...caption(panel51)} seed={0.5} foot={{ items: [PROGRAM, profil.length].map((n, i) => ({ value: num(n), note: panel51.foot(num(PENGISI_PROGRAM))[i] })) }}>
          <Donut
            label={panel51.title}
            data={[SDG, 100 - SDG].map((value, i) => ({ name: panel51.names[i], note: panel51.sub[i], value, tone: i ? "mute" : "main" }))}
            center={{ value: pct(SDG), label: panel51.center }}
            format={(v) => pct(v)}
            tip={(d) => [panel51.tip(pct(d.value))]}
          />
        </Panel>
        <Panel {...caption(t.panel52)}>
          <ProfileList items={isi.map((d) => ({ id: d.id, kind: d.kind, who: d.who, name: d.short, value: d.angka[0], unit: d.unit }))} />
        </Panel>
      </Pair>
      {isi.map(({ sdg, goals, angka, facts, icons, ...d }) => (
        <Profile key={d.id} {...d} facts={facts.map((text, k) => ({ text, value: angka[k], icon: icons[k] }))} sdg={{ goals, ...sdg }} />
      ))}
      <Flow><Prose>{t.closing}</Prose></Flow>
    </Section>
  );
}
