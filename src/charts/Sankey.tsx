import type { ReactNode } from "react";
import { Dither, type DitherProps } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { layoutSankey, SLIM, type SankeyRow } from "./sankey.layout";
import css from "./sankey.module.css";

type Text = { value: string; share: string; tip: string[] };
export type SankeyProps = {
  label: string;
  /** Yang paling atas diurutkan duluan. side = kolom tambahan dengan porsinya, cuma ada di layar lebar. */
  data: (SankeyRow & Text & { side: [string, string] })[];
  /** tone = warna alirannya; face = warna kotaknya, cukup tua untuk teks putih. */
  sources: (Text & { name: string; note: string; tone: string; face: Pick<DitherProps, "tone" | "shades"> })[];
  head: Record<"from" | "to" | "value" | "side", string>;
};

const THIN = 6; // px; di bawah ini titik dithernya bikin pitanya kelihatan putus, jadi warnanya dibuat rata dan mulai dari yang kedua

/** Alirannya saja. source dan target = tulisan di tiap ujungnya. */
function Streams({ data, sources, shape, source, target, more = () => [] }: Pick<SankeyProps, "data" | "sources"> & {
  shape?: typeof SLIM;
  source?: (s: SankeyProps["sources"][number]) => ReactNode;
  target: (d: SankeyProps["data"][number]) => ReactNode;
  /** Baris tambahan di tooltip tujuan, untuk yang tidak muat ditulis. */
  more?: (d: SankeyProps["data"][number]) => string[];
}) {
  const { height, sources: blocks, targets } = layoutSankey(data, shape);
  return (
    <div className={css.flow} style={{ height }}>
      {sources.map((s, k) => (
        <div key={s.name} className={css.source} data-source={k} data-slim={blocks[k].size < 64 || undefined} style={{ top: blocks[k].top, height: blocks[k].size }} {...mark(s.name, s.tip, k === 0)}>
          <Dither {...s.face} speed={14} wave={{ base: 0.3, along: 0.5 }} />
          {source?.(s)}
        </div>
      ))}
      {targets.map(({ d, top, size, roomy, flows }, i) => (
        <div key={d.name} className={css.route} data-roomy={roomy || undefined} style={{ top, height: size, "--wait": `${wait(i, targets.length)}ms` }} {...mark(d.name, [...more(d), ...d.tip], false)}>
          {flows.map((f) => (
            <div key={f.source} className={css.lane} data-from={f.source} style={{ top: f.top, height: f.height }}>
              <div style={{ clipPath: f.clip }}>
                <Dither tone={sources[f.source].tone} speed={f.speed} shape={{ type: "flow", ...f.path, seed: 2 * i + f.source }} {...(f.size < THIN && { shades: [1], spread: 0.1 })} />
              </div>
            </div>
          ))}
          {flows.map((f) => <i key={f.source} className={css.node} data-from={f.source} style={{ top: f.at, height: f.size, background: `var(--${sources[f.source].tone}-solid)` }} />)}
          <div className={css.tag}>{target(d)}</div>
        </div>
      ))}
    </div>
  );
}

/**
 * Aliran: dari mana asalnya, dan ke siapa saja. Tebal pitanya sebanding nilainya, dan pita yang tebal mengalir lebih cepat.
 * Di HP susunannya lain: alirannya selebar kartu, tulisan sumbernya di atas grafik, dan tulisan tujuannya menumpang di alirannya.
 */
export function Sankey({ label, data, sources, head }: SankeyProps) {
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.wide}>
        <div className={css.head}><span>{head.from}</span><div><span>{head.to}</span><span>{head.value}</span><span>{head.side}</span></div></div>
        <Streams
          data={data}
          sources={sources}
          source={(s) => <><span>{s.name}</span><b><Num>{s.value}</Num></b><small>{s.note}</small></>}
          target={(d) => <><span>{d.name}</span><p><b><Num>{d.value}</Num></b> <small>({d.share})</small></p><em>{d.side[0]} <small>({d.side[1]})</small></em></>}
        />
      </div>
      <div className={css.slim}>
        <div className={css.sums}>
          {sources.map((s, k) => (
            <div key={s.name} data-source={k} {...mark(s.name, s.tip, false)}>
              <span><i style={{ background: `var(--${s.tone}-solid)` }} />{s.name}</span><b><Num>{s.value}</Num></b> <small>{s.share}</small>
            </div>
          ))}
        </div>
        <Streams
          data={data}
          sources={sources}
          shape={SLIM}
          target={(d) => <><span>{d.name}</span><b><Num>{d.value}</Num></b><small>{d.share}</small></>}
          more={(d) => [`${d.value} (${d.share})`]}
        />
      </div>
    </Reveal>
  );
}
