import { karakter } from "@/assets/karakter";
import { Figure } from "@/blocks/Figure";
import { Panel, PanelGroup } from "@/blocks/Panel";
import { Section } from "@/blocks/Section";
import { Flow, Prose, Subheading } from "@/blocks/Text";
import { Bars } from "@/charts/Bars";
import { BarTable } from "@/charts/BarTable";
import { caption, head, legend } from "@/chapters/tools";
import type { SectionProps } from "@/chapters/types";
import { fakultas } from "../data";
import type { Text } from "../text.id";

/** 1.4 Asal fakultas para pengurus. */
export function Fakultas({ t, f: { num, pct } }: SectionProps<Text["fakultas"]>) {
  return (
    <Section
      {...head(t)}
      art={karakter.agro}
      seed={0.75}
      figure={
        <Figure bare {...t.figure} legend={legend(t.figure.legend, "main", "accent", "mute")}>
          <BarTable
            label={t.figure.title}
            data={fakultas.map((d) => ({ ...d, name: t.names[d.id] }))}
            dense
            strong={(d) => ["fahutan", "vokasi", "fkg"].includes(d.id)}
            mute={(d) => ["sps", "pku"].includes(d.id)}
            columns={[
              { key: "ormawa", title: t.figure.count[0], short: t.figure.count[1], bar: true, axis: 4, format: num, tag: (d) => (d.id === "fahutan" ? t.figure.highest : d.id === "fkg" ? t.figure.lowest : undefined), hot: (d) => d.id === "fkg" },
              { key: "posisi", title: t.figure.seats[0], short: t.figure.seats[1], bar: true, axis: 4, format: num, tag: (d) => (d.id === "vokasi" ? `(${pct(15.5)})` : undefined), hot: (d) => d.id === "vokasi" },
            ]}
            tip={(d) => t.figure.tip(d.ormawa, num(d.posisi))}
          />
        </Figure>
      }
    >
      <Flow>
        <Prose>{t.intro}</Prose>
        <Subheading>{t.heading}</Subheading>
        <Prose>{t.body}</Prose>
        <Panel {...caption(t.panel)}>
          {([["ormawa", "fahutan"], ["posisi", "vokasi"]] as const).map(([key, best]) => (
            <PanelGroup key={key} title={t.panel.groups[key]}>
              <Bars
                label={t.panel.groups[key]}
                data={(["fahutan", "vokasi", "fkg"] as const).map((id) => ({ ...fakultas.find((d) => d.id === id)!, name: t.panel.names[id] }))}
                value={key}
                thickness={22}
                gap={8}
                hot={(d) => d.id === best}
                gain={(d) => (d.id === best ? { text: t.panel.best[key], tone: "accent" } : undefined)}
                note={(d) => (d.id === "fkg" ? t.panel.least : "")}
                format={num}
                tip={(d) => [t.names[d.id], ...t.figure.tip(d.ormawa, num(d.posisi))]}
              />
            </PanelGroup>
          ))}
        </Panel>
      </Flow>
    </Section>
  );
}
