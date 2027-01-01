import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelNote } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Legend } from "@/charts/Legend";
import { Pixels } from "@/charts/Pixels";
import { Units } from "@/charts/Units";
import { caption, head, legend, named } from "@/chapters/tools";
import type { Klaster } from "@/chapters/klaster";
import type { SectionProps } from "@/chapters/types";
import { interaksi, KLASTER, MEDIAN_INTERAKSI, metrik, partisipasi, partisipasi2025, PELAPOR, RHO_PENGIKUT } from "../data";
import { pengikut } from "../pengikut";
import type { Text } from "../text.id";

const SKALA = ["sangat", "meningkat", "cukup", "tidak"] as const;
const TONES = { sangat: "step4", meningkat: "step2", cukup: "step1", tidak: "mute" };
const PUDAR = ["Komunitas", "IOMS"]; // warna tertuanya mirip klaster lain, jadi tidak dipakai di kotak kecil

/** 3.6 Pengikut dan partisipasi: yang dirasakan, yang terhitung, dan yang belum bisa dihitung. */
export function Digital({ t, f: { num, pct, share }, names }: SectionProps<Text["digital"]>) {
  const { axes, stat, star, anon, tip, ...figure } = t.figure;
  const skala = SKALA.map((key) => t.panel38.names[key]);

  return (
    <Section {...head(t)} art={karakter.evaluator} seed={0.25}>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Panel {...caption(t.panel38)}>
        <Bars
          label={t.panel38.title}
          data={[{ name: "2026", ...partisipasi }, { name: "2025", ...partisipasi2025 }].map((d) => {
            const total = d.sangat + d.meningkat + d.cukup + d.tidak;
            return { name: d.name, ...Object.fromEntries(SKALA.map((key) => [key, (d[key] / total) * 100])) } as { name: string } & typeof partisipasi;
          })}
          series={SKALA.map((key) => ({ key, name: t.panel38.names[key], tone: TONES[key] }))}
          thickness={26}
          format={(v) => pct(v)}
          parts={(d, key) => { const v = d[key as "sangat"]; return v < 5 ? "" : pct(v); }}
        />
        <Legend items={legend(skala, ...SKALA.map((key) => TONES[key]))} />
      </Panel>

      <Subheading>{t.heading1}</Subheading>
      <Figure {...figure}>
        <Pixels
          label={figure.title}
          data={pengikut.map((d) => ({ ...d, group: names[d.group as Klaster] }))}
          groups={KLASTER.map((id) => ({ name: names[id], tone: id, shades: PUDAR.includes(id) ? [1, 3] : undefined }))}
          axes={axes}
          star={{ name: "HIMAGA", note: star(names.OMDA) }}
          anon={anon}
          stat={{ value: `ρ = ${num(RHO_PENGIKUT, 3)}`, at: RHO_PENGIKUT, ...stat }}
          format={num}
          tip={(d) => tip(d.group, num(d.x), num(d.y))}
        />
      </Figure>
      <Flow><Prose>{t.body1}</Prose></Flow>

      <Subheading>{t.heading2}</Subheading>
      <Figure {...t.figure21}>
        <Bars
          label={t.figure21.title}
          data={named(metrik, t.figure21.names).map((d) => ({ ...d, value: Math.max(0, d.rho) }))}
          axis={5}
          trackTo={1}
          axisLabel={t.figure21.axis}
          above="notes"
          thickness={24}
          mute={(d) => d.rho < 0.2}
          format={(v) => num(v, 3)}
          show={(d) => num(d.rho, 3).replace("-", "−")}
          axisFormat={(v) => num(v, 1)}
          note={(d) => t.figure21.status[d.id]}
          tip={(d) => [`ρ = ${num(d.rho, 3).replace("-", "−")}`, t.figure21.status[d.id], t.figure21.tip(d.n)]}
        />
      </Figure>
      <Flow>
        <Prose>{t.body2}</Prose>
        <Subheading>{t.heading3}</Subheading>
        <Prose>{t.body3}</Prose>
        <Panel {...caption(t.panel39)} seed={0.65}>
          <Units
            label={t.panel39.title}
            down={3}
            data={(["valid", "kosong", "lebih"] as const).map((key) => ({
              name: t.panel39.names[key], value: num(interaksi[key]), note: share(interaksi[key], PELAPOR),
              parts: [{ n: interaksi[key], tone: { valid: "main", kosong: "mute", lebih: "accent" }[key] }], tip: [t.panel39.tip(share(interaksi[key], PELAPOR))],
            }))}
          />
          <PanelNote>{t.panel39.median(pct(MEDIAN_INTERAKSI))}</PanelNote>
        </Panel>
      </Flow>
    </Section>
  );
}
