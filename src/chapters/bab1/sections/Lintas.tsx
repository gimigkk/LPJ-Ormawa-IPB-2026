import { karakter } from "@/assets/karakter";
import ombak from "@/assets/perangko/ombak.webp";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Pair, Prose, Subheading } from "@/blocks/Text";
import { Ticket } from "@/blocks/Ticket";
import { Bars } from "@/charts/Bars";
import { Donut } from "@/charts/Donut";
import { sum } from "@/lib/scale";
import { caption, head, named } from "@/chapters/tools";
import type { Klaster } from "@/chapters/klaster";
import type { SectionProps } from "@/chapters/types";
import { bidang, kepengurusan, lintas, PELAPOR } from "../data";
import type { Text } from "../text.id";

/** 1.5 Ormawa yang anggotanya lintas fakultas, dan bidang minatnya. */
export function Lintas({ t, f: { num, pct, share }, names }: SectionProps<Text["lintas"]>) {
  const total = sum(lintas.map((d) => d.n));
  const anggota = (id: Klaster) => lintas.find((d) => d.id === id)!.n;
  /** Panel 7: dari tiap klaster, berapa yang bergerak di tiga bidang teratas. */
  const minat = named([{ id: "UKM", n: sum(bidang.map((b) => b.ukm)) }, { id: "Komunitas", n: sum(bidang.map((b) => b.komunitas)) }], names)
    .map((d) => ({ ...d, of: kepengurusan.find((k) => k.id === d.id)!.n }));

  return (
    <Section {...head(t)} art={karakter.kelautan} seed={0.9}>
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Pair>
        <Panel {...caption(t.panel5)}>
          <Donut
            label={t.panel5.title}
            center={{ value: share(total, PELAPOR), label: t.panel5.center }}
            data={[
              { name: names.UKM, value: anggota("UKM"), tone: "step4" },
              { name: names.OMDA, value: anggota("OMDA"), tone: "step2" },
              { name: t.panel5.other, value: total - anggota("UKM") - anggota("OMDA"), tone: "step1" },
              { name: t.panel5.none, value: PELAPOR - total, tone: "mute" },
            ]}
            format={num}
            tip={(d, part) => [t.panel5.tip(d.value, PELAPOR), pct(part * 100)]}
          />
        </Panel>
        <Panel {...caption(t.panel6)} seed={0.9}>
          <Bars
            label={t.panel6.title}
            data={named(lintas, names).map((d) => ({ ...d, value: (d.n / d.of) * 100 }))}
            thickness={18}
            gap={12}
            track="flat"
            trackTo={100}
            format={(v) => pct(v, 0)}
            rail={(d) => pct(d.value, 0)}
            sub={(d) => `${d.n}/${d.of}`}
            tip={(d) => t.panel6.tip(d.n, d.of)}
          />
        </Panel>
      </Pair>
      <Flow>
        <Subheading>{t.heading}</Subheading>
        <Prose>{t.body}</Prose>
        <Ticket {...caption(t.panel7)} art={ombak} seed={0.4}>
          <Bars
            label={t.panel7.title}
            data={minat.map((d) => ({ ...d, value: (d.n / d.of) * 100 }))}
            names="top"
            across
            tone="step1"
            track="flat"
            trackTo={100}
            thickness={18}
            gap={14}
            format={(v) => pct(v)}
            sub={(d) => t.panel7.sub(d.n, d.of)}
            tip={(d) => [t.panel7.sub(d.n, d.of)]}
          />
        </Ticket>
      </Flow>
      <Panel {...caption(t.panel8)} seed={0.15}>
        <Bars
          label={t.panel8.title}
          data={named(bidang, t.panel8.names).map((b, i) => ({ ...b, name: `${i + 1}. ${b.name}`, value: b.ukm + b.komunitas }))}
          names="top"
          across
          track="flat"
          thickness={18}
          gap={14}
          format={num}
          sub={(d) => t.panel8.sub(d.ukm, d.komunitas)}
          tip={(d) => [t.panel8.sub(d.ukm, d.komunitas)]}
        />
      </Panel>
    </Section>
  );
}
