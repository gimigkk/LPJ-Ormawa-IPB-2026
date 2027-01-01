import art from "@/assets/bab/bab-4.webp";
import { karakter } from "@/assets/karakter";
import { Figure, Side } from "@/blocks/Figure";
import { Section } from "@/blocks/Section";
import { Stamp } from "@/blocks/Stamp";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { Shifts } from "@/charts/Shifts";
import { sum } from "@/lib/scale";
import { head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { AKADEMIK, faktor, INTERNAL, JAWABAN, kendala, KLASTER, tema, TEMA_PER_JAWABAN } from "../data";
import type { Text } from "../text.id";

/** Di bawah ini jawabannya terlalu sedikit untuk dibandingkan. */
const SEDIKIT = 10;
const TERATAS = ["dana", "sdm", "koordinasi"];

/** 4.1 Apa yang menghambat Ormawa, di klaster mana, dan faktor apa yang paling terasa pengaruhnya. */
export function Tantangan({ t, faktor: nama, f: { num, pct, share }, names }: SectionProps<Text["tantangan"]> & { faktor: Text["faktor"] }) {
  const jawaban = sum(JAWABAN);
  const rows = named(tema, t.names).map((d) => ({ ...d, n: sum([...d.klaster]) }));
  const regulasi = rows.find((d) => d.id === "regulasi")!;
  const teratas = KLASTER.map((id, k) => {
    const n = Math.max(...rows.map((d) => d.klaster[k]));
    return { name: names[id], tema: rows.filter((d) => d.klaster[k] === n).map((d) => d.name).join(t.figure23.tie), n, of: JAWABAN[k], value: (n / JAWABAN[k]) * 100, regulasi: (regulasi.klaster[k] / JAWABAN[k]) * 100 };
  });
  const { change, colors, legend: years, ...figure24 } = t.figure24;

  return (
    <Section
      {...head(t)}
      art={karakter.evaluator}
      seed={0.35}
      backdrop={{ src: art.src, from: 0.1 }}
      figure={
        <Figure
          bare
          {...t.figure}
          legend={legend(t.figure.legend, "main", "mute")}
          side={
            <Side
              number={t.panel40.number}
              title={t.panel40.title}
              facts={[
                {
                  value: share(kendala.internal, jawaban), text: t.panel40.internal, note: t.panel40.counted,
                  chart: (
                    <Bars
                      label={t.panel40.title}
                      data={[{ name: t.panel40.title, ...kendala }]}
                      names="none"
                      thickness={18}
                      series={[{ key: "internal", name: "", tone: "main" }, { key: "lain", name: "", tone: "mute" }]}
                      format={num}
                      parts={(d, key) => { const part = key as "internal" | "lain"; return t.panel40.parts[part](num(d[part])); }}
                      tip={(d) => t.panel40.tip(num(d.internal), num(d.lain))}
                    />
                  ),
                },
                { value: t.panel40.themes(num(TEMA_PER_JAWABAN, 1)), text: t.panel40.average, note: t.panel40.note(num(AKADEMIK), num(kendala.kosong)) },
              ]}
            />
          }
        >
          <Bars
            label={t.figure.title}
            data={rows.map((d) => ({ ...d, value: (d.n / jawaban) * 100 }))}
            axis={3}
            above
            mute={(d) => !INTERNAL.includes(d.id)}
            format={(v) => pct(v)}
            axisFormat={(v) => pct(v, 0)}
            tip={(d) => [pct(d.value), t.figure.tip(d.n)]}
          />
        </Figure>
      }
    >
      <Flow><Prose>{[t.intro, t.body1]}</Prose></Flow>
      <Stamp wide text={t.stamp.text} note={t.stamp.note(num(rows[0].n), num(rows[1].n), num(jawaban))} seed={0.3} art={{ ...karakter.budaya, tall: 1.14, right: 5 }} />

      <Subheading>{t.heading1}</Subheading>
      <Figure {...t.figure23} legend={legend(t.figure23.legend, "main", "mute")}>
        <BarTable
          label={t.figure23.title}
          data={teratas}
          head={t.figure23.head}
          lead={{ title: t.figure23.lead, text: (d) => d.tema }}
          columns={[
            { key: "value", title: t.figure23.column, bar: true, format: (v) => pct(v) },
            { key: "regulasi", title: t.figure23.regulation, keep: true, format: (v) => pct(v) },
          ]}
          mute={(d) => d.of < SEDIKIT}
          tip={(d) => [d.tema, t.figure23.tip(d.n, d.of), `${t.figure23.regulation}: ${pct(d.regulasi)}`]}
        />
      </Figure>
      <Flow><Prose>{t.body2}</Prose></Flow>

      <Subheading>{t.heading2}</Subheading>
      <Figure {...figure24} legend={legend(colors, "main", "mute")}>
        <Shifts
          label={figure24.title}
          data={named(faktor, nama).map((d) => ({ name: d.name, status: change(d.skor > d.lalu, num(Math.abs(d.skor - d.lalu), 2)), strong: TERATAS.includes(d.id), cells: [{ from: d.lalu, to: d.skor }] }))}
          head={figure24.head}
          legend={years}
          direct
          least={48}
          span={[3.8, 4.6]}
          axis={4}
          format={(v) => num(v, 2)}
          axisFormat={(v) => num(v, 1)}
          tip={(_, c) => figure24.tip(num(c.from, 2), num(c.to, 2))}
        />
      </Figure>
      <Flow><Prose>{t.body3}</Prose></Flow>
    </Section>
  );
}
