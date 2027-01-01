import { mark } from "@/ui/mark";
import { Reveal } from "@/ui/Reveal";
import { Arrow } from "./Arrow";
import { layoutRange } from "./range.layout";
import css from "./shift.module.css";

export type ShiftProps = {
  label: string;
  /** Judul tooltipnya. */
  name: string;
  from: { name: string; value: number };
  to: { name: string; value: number };
  /** Batas sumbunya. Boleh tidak mulai dari nol, karena yang dibaca letak ujung panahnya; angka sumbunya tetap tampil. */
  span: [number, number];
  axis: number;
  /** Bagian utama panelnya: panah dan angkanya besar, dan di tengah kalau sebelahnya lebih tinggi. */
  big?: boolean;
  format: (v: number) => string;
  axisFormat: (v: number) => string;
};

/** Satu panah perubahan dengan angka besar di kedua ujungnya. Untuk beberapa baris sekaligus pakai Shifts. */
export function Shift({ label, name, from, to, span, axis, big, format, axisFormat }: ShiftProps) {
  const { rows: [{ d, ...at }], ticks } = layoutRange([{ name, from: from.value, to: to.value }], axis, span);
  const end = (p: ShiftProps["from"]) => <>{format(p.value)}<small>{p.name}</small></>;
  return (
    <Reveal className={css.box} data-big={big || undefined} role="group" aria-label={label} data-marks="">
      <div className={css.lines}>{ticks.map((t) => <i key={t.v} style={{ left: `${t.at}%` }}><span>{axisFormat(t.v)}</span></i>)}</div>
      <div className={css.plot} {...mark(d.name, [from, to].map((p) => `${p.name} ${format(p.value)}`), true)}>
        <Arrow {...at} tone="main" start={end(from)} end={end(to)} />
      </div>
    </Reveal>
  );
}
