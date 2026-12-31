import { niceTicks, pacer, sum } from "@/lib/scale";

export type Row = { name: string };
export type Series = { key: string; name: string; tone: string };
export type Callout = { at: number; title: string; text?: string; tone?: string };

export type BarsProps<D extends Row> = {
  /** Judul chart untuk pembaca layar. */
  label: string;
  data: D[];
  /** Nama field nilainya (bawaan "value"), atau beberapa seri untuk bar bertumpuk 100%. */
  value?: keyof D & string;
  series?: Series[];
  dir?: "h" | "v";
  /** Posisi nama baris (khusus h). */
  names?: "left" | "top" | "none";
  /** Keterangan kecil di samping atau bawah nama. */
  sub?: (d: D) => string;
  format: (v: number) => string;
  /** Angka di ujung bar, kalau beda dari nilainya sendiri. */
  show?: (d: D) => string;
  /** Catatan abu-abu setelah angkanya, lalu catatan tebal. */
  note?: (d: D) => string;
  gain?: (d: D) => { text: string; tone?: string } | undefined;
  /** Teks di kolom kanan sebagai ganti angka di ujung bar. */
  rail?: (d: D) => string;
  /** Baris yang disorot: true = warna aksen, atau nama tone lain. */
  hot?: (d: D) => boolean | string;
  /** Sisa bar: polos atau ber-dither, sampai `trackTo`. */
  track?: "flat" | "dither";
  trackTo?: number | ((d: D) => number);
  /** Jumlah garis bantu. */
  axis?: number;
  axisLabel?: string;
  axisFormat?: (v: number) => string;
  /** Keterangan di kanan kolom terakhir (khusus v). */
  callouts?: (d: D) => Callout[];
  /** Baris tooltip. */
  tip?: (d: D) => string[];
  thickness?: number;
  gap?: number;
  height?: number;
};

const read = (d: Row, key: string) => Number((d as Record<string, unknown>)[key] ?? 0);

/** Semua posisi dalam persen 0..100 dari plot. Murni: angka masuk, angka keluar. */
export function layoutBars<D extends Row>(p: BarsProps<D>) {
  const { data, dir = "h", format } = p;
  const shares = p.series;
  const key = p.value ?? "value";
  const trackOf = (d: D) => (typeof p.trackTo === "function" ? p.trackTo(d) : (p.trackTo ?? 0));

  let top = shares ? 100 : Math.max(...data.map((d) => read(d, key)), ...(p.track ? data.map(trackOf) : []));
  const ticks = p.axis ? niceTicks(top, p.axis) : [];
  if (ticks.length) top = ticks[ticks.length - 1];
  const pos = (v: number) => (v / top) * 100;

  const speed = pacer(shares ? data.flatMap((d) => shares.map((s) => read(d, s.key))) : data.map((d) => read(d, key)));

  const rows = data.map((d, i) => {
    const lit = p.hot?.(d);
    const hot = !!lit;
    const phase = (i * 0.33 + 0.1) % 1;
    const total = shares && sum(shares.map((s) => read(d, s.key)));
    const parts = shares
      ? shares.map((s) => ({ id: s.key, tone: s.tone, value: read(d, s.key), size: (read(d, s.key) / (total || 1)) * 100 }))
      : [{ id: key, tone: typeof lit === "string" ? lit : lit ? "accent" : "main", value: read(d, key), size: read(d, key) }];
    let x = 0;
    const segs = parts.filter((s) => s.value > 0).map(({ size, value, ...s }) => ({ ...s, from: pos(x), to: pos((x += size)), speed: speed(value), phase }));
    const end = pos(x);

    /* kolom: sisanya berdiri di belakang bar; baris: mulai setelah ujung bar, terpisah celah */
    const behind = p.track === "flat" || dir === "v";
    const limit = pos(trackOf(d) || top);
    const track = p.track && (p.track === "flat" || limit - end > 0.01)
      ? { from: behind ? 0 : end, to: limit, start: behind ? end / limit : 0, behind }
      : undefined;

    return {
      d, hot, segs, track,
      /* angkanya duduk di ujung bar, atau di ujung sisa ber-dither supaya tidak menimpanya */
      label: shares ? undefined : { at: p.track === "dither" ? limit : end, text: p.show?.(d) ?? format(read(d, key)), note: p.note?.(d), gain: p.gain?.(d) },
      rail: p.rail?.(d),
      callouts: (p.callouts?.(d) ?? []).map((c) => ({ ...c, at: pos(c.at) })),
      lines: p.tip?.(d) ?? (shares ? shares.map((s) => `${s.name}: ${format(read(d, s.key))}`) : [format(read(d, key))]),
    };
  });

  return { rows, ticks: ticks.map((v) => ({ at: pos(v), text: (p.axisFormat ?? format)(v) })) };
}
