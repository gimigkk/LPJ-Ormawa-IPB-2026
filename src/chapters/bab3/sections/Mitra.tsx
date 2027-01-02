import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Pair, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { Donut } from "@/charts/Donut";
import { Heat } from "@/charts/Heat";
import { Legend } from "@/charts/Legend";
import { sum } from "@/lib/scale";
import { caption, head, legend, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { FREKUENSI, frekuensi, jenisMitra, KLASTER, mitra, PELAPOR } from "../data";
import type { Text } from "../text.id";

/** 3.2 Dengan siapa saja, di klaster mana, dan apa yang berubah dari 2025. */
export function Mitra({ t, partners, f: { num, pct, share }, names }: SectionProps<Text["mitra"]> & { partners: Text["partners"] }) {
  const pilihan = sum(mitra.map((d) => d.n));
  const jenis = named(jenisMitra, partners);
  const kelompok = named(mitra, t.groups);
  const tones = { pendidikan: "accent", swasta: "step4", pemerintah: "step2", ngo: "step1", lainnya: "mute" };
  const pelapor = (id: (typeof KLASTER)[number]) => { const d = frekuensi.find((k) => k.id === id)!; return sum(FREKUENSI.map((key) => d[key])); };

  return (
    <Section {...head(t)} art={karakter.kelautan} seed={0.55}>
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
      </Flow>
      <Pair>
        <Panel {...caption(t.panel31)}>
          <Donut
            label={t.panel31.title}
            center={{ value: share(mitra[0].n, pilihan), label: t.panel31.center }}
            data={kelompok.map((d) => ({ name: d.name, value: d.n, tone: tones[d.id] }))}
            format={(v) => share(v, pilihan)}
            extra={(v) => `(${num(v)})`}
            tip={(d) => [share(d.value, pilihan), t.panel31.tip(num(d.value))]}
          />
        </Panel>
        <Panel {...caption(t.panel32)} seed={0.25}>
          <Bars
            label={t.panel32.title}
            data={jenis.map((d) => ({ ...d, value: (d.n / PELAPOR) * 100 }))}
            thickness={18}
            gap={10}
            track="flat"
            trackTo={100}
            format={(v) => pct(v)}
            rail={(d) => pct(d.value)}
            tip={(d) => [pct(d.value), t.panel32.tip(num(d.n))]}
          />
        </Panel>
      </Pair>
      <Figure {...t.figure}>
        <Heat
          label={t.figure.title}
          head={t.figure.head}
          data={jenis.map((d) => ({ name: d.name, cells: [...d.klaster] }))}
          columns={KLASTER.map((id) => ({ name: names[id], note: t.figure.sub(pelapor(id)) }))}
          domain={[0, 100]}
          format={(v) => pct(v, 0)}
          tip={(_, k, v) => [t.figure.tip(pct(v, 0), names[KLASTER[k]])]}
        />
      </Figure>
      <Flow>
        <Subheading>{t.heading2}</Subheading>
        <Prose>{t.body2}</Prose>
        <Panel {...caption(t.change)} seed={0.75}>
          <Bars
            label={t.change.title}
            data={kelompok.map((d) => ({ ...d, value: (d.n / pilihan) * 100 }))}
            past={(d) => d.lalu}
            thickness={18}
            gap={14}
            hot={(d) => d.id === "pendidikan"}
            format={(v) => pct(v)}
            gain={(d) => ({ text: t.change.diff(d.value - d.lalu, num(Math.abs(d.value - d.lalu), 1)), tone: d.id === "pendidikan" ? "accent" : undefined })}
            tip={(d) => t.change.tip(pct(d.value), pct(d.lalu))}
          />
          <Legend items={legend(["2026", "2025"], "main", "mute")} />
        </Panel>
      </Flow>
    </Section>
  );
}
