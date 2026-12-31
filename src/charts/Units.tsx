import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { layoutBridge, layoutUnits, type BridgeStep, type UnitItem } from "./units.layout";
import css from "./units.module.css";

type Piece = { from: number; to: number; tone: string; speed: number };

/** Sekumpulan kotak, satu kotak = satu satuan. Lebar kotaknya --u, diatur pembungkusnya. */
const Squares = ({ parts, down, cols }: { parts: Piece[]; down: number; cols: number }) => (
  <div className={css.squares} style={{ "--cols": cols, "--down": down }}>
    {parts.map((p) => (
      <div key={p.from} className={css.part}>
        <Dither tone={p.tone} speed={p.speed} swell={0.12} spread={0.36} shape={{ type: "units", down, from: p.from, to: p.to }} wave={{ base: 0.4, along: 0.44, skew: -0.1, amp: 0 }} />
      </div>
    ))}
  </div>
);

export type UnitsProps = {
  /** Judul chart untuk pembaca layar. */
  label: string;
  data: UnitItem[];
  /** Tinggi tiap kelompok, dalam kotak. */
  down: number;
  /** Kelompoknya berjajar ke samping, bukan ke bawah. */
  side?: boolean;
};

/** Kelompok kotak satuan: jumlahnya bisa dihitung, bukan cuma dikira-kira dari panjang bar. */
export function Units({ label, data, down, side }: UnitsProps) {
  const items = layoutUnits(data, down);
  const cols = items.map((d) => d.cols);
  const thin = side && cols[cols.length - 1] === 1; // kelompok terakhir selebar satu kotak, namanya butuh ruang lebih
  const across = side ? cols.reduce((s, c) => s + c + 1, -1) : Math.max(...cols);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.units} data-side={side || undefined} style={{ "--across": across, ...(thin && { "--tail": "52px" }) }}>
        {items.map((d, i) => (
          <div key={d.name} className={css.item} style={{ "--wait": `${wait(i, items.length)}ms` }} {...mark(d.name, d.tip ?? [d.value], i === 0)}>
            <p className={css.head}>
              <span className={css.name}>{d.name}{d.sub && <small>{d.sub}</small>}</span>
              <span className={css.value}><b><Num>{d.value}</Num></b>{d.note && <small>{d.note}</small>}</span>
            </p>
            <Squares parts={d.parts} down={down} cols={d.cols} />
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export type BridgeProps = {
  label: string;
  /** Jumlah awal dan akhir, dengan nama tahunnya. */
  from: { name: string; value: number };
  to: { name: string; value: number };
  steps: BridgeStep[];
  format: (v: number) => string;
  signed: (v: number) => string;
  tip: (s: BridgeStep) => string[];
};

/** Tangga: dari mana selisih dua jumlah berasal. Tiap anak tangga mulai di ujung yang sebelumnya. */
export function Bridge({ label, from, to, steps, format, signed, tip }: BridgeProps) {
  const view = layoutBridge(from.value, steps);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.bridge} style={{ "--across": view.span + 2, "--n": steps.length }}>
        <i className={css.guide} style={{ "--at": view.from }} />
        <i className={css.guide} style={{ "--at": view.to }} />
        <p className={css.end}><span className={css.name}>{from.name}</span><b style={{ "--at": view.from }}>{format(from.value)}</b></p>
        {view.steps.map((s, i) => (
          <div key={s.name} className={css.step} data-down={s.delta < 0 || undefined} style={{ "--wait": `${i * 160}ms` }} {...mark(s.name, tip(s), i === 0)}>
            <span className={css.name}>{s.name}</span>
            <div className={css.run} style={{ "--at": s.start }}>
              <Squares parts={[{ from: 0, to: s.n, tone: s.delta < 0 ? "accent" : "main", speed: s.speed }]} down={1} cols={s.n} />
              <b>{signed(s.delta)}</b>
            </div>
          </div>
        ))}
        <p className={css.end}><span className={css.name}>{to.name}</span><b style={{ "--at": view.to }}><Num>{format(to.value)}</Num></b></p>
      </div>
    </Reveal>
  );
}
