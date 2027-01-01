import art from "@/assets/bab/bab-3.webp";
import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { RangeTable } from "@/charts/RangeTable";
import { head, named } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { kaitan } from "../data";
import type { Text } from "../text.id";

/** 3.4 Jejaring beriringan dengan banyaknya program, bahkan setelah ukuran kepengurusan diperhitungkan. */
export function Kaitan({ t, f: { num } }: SectionProps<Text["kaitan"]>) {
  const { names, status, ends, faded, tip, ...figure } = t.figure;
  const p = (v: number) => (v < 0.001 ? `p < ${num(0.001, 3)}` : `p = ${num(v, 2)}`);
  return (
    <Section
      {...head(t)}
      art={karakter.atlet}
      seed={0.45}
      backdrop={{ src: art.src, from: 0.4 }}
      figure={
        <Figure bare {...figure}>
          <RangeTable
            label={figure.title}
            data={named(kaitan, names).map((d) => ({ name: d.name, status: status[d.id], strong: d.id === "volume", cells: d.cells.map((c) => ({ from: c.from, to: c.to, note: p(c.p) })) }))}
            head={figure.head}
            ends={[{ name: ends[0], tone: "step1" }, { name: ends[1], tone: "main" }]}
            faded={faded}
            format={(v) => num(v, 2)}
            axisFormat={(v) => num(v, 1)}
            tip={(column, c) => tip(column, num(c.from, 2), num(c.to, 2), c.note!)}
          />
        </Figure>
      }
    >
      <Flow><Prose>{t.intro}</Prose></Flow>
      <Flow>
        <Subheading>{t.heading1}</Subheading>
        <Prose>{t.body1}</Prose>
      </Flow>
    </Section>
  );
}
