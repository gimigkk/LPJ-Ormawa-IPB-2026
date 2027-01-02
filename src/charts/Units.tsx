import { Dither } from "@/dither/Dither";
import { wait } from "@/lib/scale";
import { mark } from "@/ui/mark";
import { Num } from "@/ui/Num";
import { Reveal } from "@/ui/Reveal";
import { BeforeAfter } from "./Arrow";
import { layoutChanges, layoutUnits, type Change, type UnitItem } from "./units.layout";
import css from "./units.module.css";

/** Lebar kartu yang punya susunan sendiri: di atas 640 px, sampai 640 px, sampai 400 px. */
const AT = ["wide", "narrow", "slim"];

type Piece = { from: number; to: number; tone: string; speed: number };

/** Sekumpulan kotak, satu kotak = satu satuan. Lebar kotaknya --u, diatur pembungkusnya. `at` = lebar kartu yang memakai susunan ini. */
const Squares = ({ parts, down, cols, at }: { parts: Piece[]; down: number; cols: number; at?: string }) => (
  <div className={css.squares} data-at={at} style={{ "--cols": cols, "--down": down }}>
    {parts.map((p) => (
      <div key={p.from} className={css.part}>
        <Dither tone={p.tone} speed={p.speed} swell={0.17} spread={0.3} shape={{ type: "units", down, from: p.from, to: p.to }} wave={{ base: 0.52, along: 0.14, skew: -0.04, amp: 0 }} />
      </div>
    ))}
  </div>
);

export type UnitsProps = {
  /** Judul chart untuk pembaca layar. */
  label: string;
  data: UnitItem[];
  /** Tinggi tiap kelompok, dalam kotak; `narrow` = tingginya di kartu sempit, `slim` = di HP. Makin tinggi, makin besar kotaknya. */
  down: number;
  narrow?: number;
  slim?: number;
  /** Kelompoknya berjajar ke samping, bukan ke bawah. */
  side?: boolean;
  /** Tiap kelompok satu baris: nama, kotak, angka. */
  rows?: boolean;
  /** Di layar lebar, angkanya di kanan atas tiap kelompok (untuk panel `inline`). */
  end?: boolean;
};

/** Kelompok kotak satuan: jumlahnya bisa dihitung, bukan cuma dikira-kira dari panjang bar. */
export function Units({ label, data, down, narrow = down, slim = narrow, side, rows, end }: UnitsProps) {
  const tiers = [down, narrow, slim].map((d) => layoutUnits(data, d));
  const items = tiers[0];
  const slimLast = side && items[items.length - 1].cols === 1; // kelompok terakhir selebar satu kotak: namanya butuh ruang lebih, minimal selebar kata terpanjangnya
  const word = Math.max(...data[data.length - 1].name.split(" ").map((w) => w.length));
  const fit = (cols: number[]) => ({
    across: side ? cols.reduce((s, c) => s + c + 1, -1) : Math.max(...cols),
    tail: slimLast ? `${Math.max(52, Math.round(word * 7.5) - 12)}px` : "0px",
  });
  const sizes = Object.fromEntries(tiers.flatMap((set, i) => { const { across, tail } = fit(set.map((d) => d.cols)); return [[`--${AT[i]}`, across], [`--${AT[i]}-tail`, tail]]; }));
  const same = down === narrow && narrow === slim;
  return (
    <Reveal className={css.box} role="group" aria-label={label} data-marks="">
      <div className={css.units} data-side={side || undefined} data-rows={rows || undefined} data-end={end || undefined} style={{ ...sizes, "--last": slimLast ? "calc(var(--u) + var(--tail))" : undefined, "--longest": Math.max(...items.map((d) => d.name.length)) }}>
        {items.map((d, i) => (
          <div key={d.name} className={css.item} style={{ "--wait": `${wait(i, items.length)}ms` }} {...mark(d.name, d.tip ?? [d.value], i === 0)}>
            <p className={css.head}>
              <span className={css.name}>{d.name}{d.sub && <small>{d.sub}</small>}{d.change && <BeforeAfter {...d.change} />}</span>
              {d.figures
                ? <span className={css.figures}>{d.figures.map((f) => <span key={f.value} data-hi={!!f.tag || undefined}><b><Num>{f.value}</Num></b>{f.tag && <small>{f.tag}</small>}</span>)}</span>
                : <span className={css.value}><b><Num>{d.value}</Num></b>{d.note && <small>{d.note}</small>}</span>}
            </p>
            {same
              ? <Squares parts={d.parts} down={down} cols={d.cols} />
              : [down, narrow, slim].map((n, k, all) => all.indexOf(n) === k && <Squares key={n} parts={d.parts} down={n} cols={tiers[k][i].cols} at={AT.filter((_, j) => all[j] === n).join(" ")} />)}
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
      <div className={css.changes} style={{ "--across": view.left + view.right, "--zero": view.left, "--longest": Math.max(...data.map((d) => d.name.length)) }}>
        {view.rows.map((d, i) => (
          <div key={d.name} className={css.change} data-down={d.delta < 0 || undefined} style={{ "--wait": `${wait(i, data.length)}ms` }} {...mark(d.name, tip(d), i === 0)}>
            <span className={css.name}>{d.name}</span>
            <div className={css.run}>
              <div style={{ marginLeft: `calc(var(--u) * ${d.start})` }}>
                <Squares parts={[{ from: 0, to: d.n, tone: d.delta < 0 ? "mute" : "main", speed: d.speed }]} down={1} cols={d.n} />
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
