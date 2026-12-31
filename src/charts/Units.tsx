import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { layoutChanges, layoutUnits, type Change, type UnitItem } from "./units.layout";
import css from "./units.module.css";

type Piece = { from: number; to: number; tone: string; speed: number };

/** Sekumpulan kotak, satu kotak = satu satuan. Lebar kotaknya --u, diatur pembungkusnya. */
const Squares = ({ parts, down, cols }: { parts: Piece[]; down: number; cols: number }) => (
  <div className={css.squares} style={{ "--cols": cols, "--down": down }}>
    {parts.map((p) => (
      <div key={p.from} className={css.part}>
        <Dither tone={p.tone} speed={p.speed} swell={0.17} spread={0.36} shape={{ type: "units", down, from: p.from, to: p.to }} wave={{ base: 0.46, along: 0.34, skew: -0.06, amp: 0 }} />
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

export type ChangesProps = {
  label: string;
  data: Change[];
  /** Baris penjumlahan di bawah. */
  total: { name: string; note: string };
  signed: (v: number) => string;
  tip: (d: Change) => string[];
};

/** Siapa bertambah dan siapa berkurang, dijumlah di bawah seperti struk. Yang turun mengarah ke kiri garis nol. */
export function Changes({ label, data, total, signed, tip }: ChangesProps) {
  const view = layoutChanges(data);
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.changes} style={{ "--across": view.left + view.right, "--zero": view.left }}>
        {view.rows.map((d, i) => (
          <div key={d.name} className={css.change} data-down={d.delta < 0 || undefined} style={{ "--wait": `${wait(i, data.length)}ms` }} {...mark(d.name, tip(d), i === 0)}>
            <span className={css.name}>{d.name}</span>
            <div className={css.run}>
              <div style={{ marginLeft: `calc(var(--u) * ${d.start})` }}>
                <Squares parts={[{ from: 0, to: d.n, tone: d.delta < 0 ? "accent" : "main", speed: d.speed }]} down={1} cols={d.n} />
              </div>
            </div>
            <b>{signed(d.delta)}</b>
          </div>
        ))}
        <p className={css.total}><span className={css.name}>{total.name}</span><span>{total.note}</span><b><Num>{signed(view.total)}</Num></b></p>
      </div>
    </Reveal>
  );
}
