import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Legend } from "@/charts/Legend";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { jangkauan, konten, PELAPOR, platform } from "../data";
import type { Text } from "../text.id";

const AKSES = ["acara", "pendaftaran"];

/** 3.5 Di mana Ormawa memublikasikan kegiatannya, apa isinya, dan seberapa jauh jangkauannya dinilai. */
export function Medsos({ t, f: { num, pct, share } }: SectionProps<Text["medsos"]>) {
  const porsi = (n: number) => (n / PELAPOR) * 100;
  return (
    <Section {...head(t)} art={karakter.media} seed={0.7}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
        <Panel {...caption(t.panel36)}>
          <Bars
            label={t.panel36.title}
            data={platform.map((d) => ({ name: d.name, value: porsi(d.dipakai), efektif: porsi(d.efektif), d }))}
            past={(d) => d.efektif}
            pastTone="accent"
            thickness={18}
            gap={12}
            format={(v) => pct(v)}
            tip={({ d }) => t.panel36.tip(num(d.dipakai), num(d.efektif))}
          />
          <Legend items={legend(t.panel36.names, "main", "accent")} />
        </Panel>
      </Flow>
      <Figure {...t.figure} legend={legend(t.figure.legend, "main", "mute")}>
        <Bars
          label={t.figure.title}
          data={named(konten, t.figure.names).map((d) => ({ ...d, value: porsi(d.n) }))}
          axis={4}
          above
          mute={(d) => !AKSES.includes(d.id)}
          format={(v) => pct(v)}
          axisFormat={(v) => pct(v, 0)}
          tip={(d) => [pct(d.value), t.figure.tip(num(d.n))]}
        />
      </Figure>
      <Flow>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.panel37)} seed={0.4}>
          <Bars
            label={t.panel37.title}
            dir="v"
            height={132}
            data={named(jangkauan, t.panel37.names).map((d) => ({ ...d, value: d.n }))}
            mute={(d) => d.id === "cukup"}
            format={num}
            tip={(d) => t.panel37.tip(d.n, share(d.n, PELAPOR))}
          />
        </Panel>
      </Flow>
    </Section>
  );
}
