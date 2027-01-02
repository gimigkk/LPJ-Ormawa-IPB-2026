import type { ReactNode } from "react";
import { niceTicks, pacer, sum } from "@/lib/scale";

export type Row = { name: string };
export type Series = { key: string; name: string; tone: string };
/** Garis acuan tegak lurus bar, misalnya rata-rata semua. */
export type Reference = { at: number; text: string };
/** Keterangan untuk sebagian kolom, `from` sampai `to`, ditandai kurung di sampingnya. */
export type Callout = { from: number; to: number; title: string; text?: string; tone?: string };

export type BarsProps<D extends Row> = {
  /** Judul chart untuk pembaca layar. */
  label: string;
  data: D[];
  /** Nama field nilainya (bawaan "value"), atau beberapa seri untuk bar bertumpuk 100%. */
  value?: keyof D & string;
  series?: Series[];
  /** Serinya ditumpuk menurut nilainya sendiri, bukan sebagai bagian dari 100%. */
  absolute?: boolean;
  /** Pembanding di baris yang sama, misalnya tahun lalu: bar tipis abu-abu di bawah bar utama (khusus h). */
  past?: (d: D) => number;
  /** Warna bar tipisnya, kalau pembandingnya ukuran lain dan bukan tahun lalu. */
  pastTone?: string;
  /** Batangnya tipis dengan titik di ujung: untuk nilai tengah seperti median, yang bukan jumlah (khusus h). */
  dot?: boolean;
  refs?: Reference[];
  /** Angkanya di kolom sendiri, rata kanan, dan catatannya di bawah nama: untuk chart bergaris acuan, supaya garisnya tidak terpotong angka (khusus names "left"). */
  column?: boolean;
  /** Di layar sempit namanya selalu di atas bar. Bawaannya cuma kalau angkanya punya catatan. "notes" = catatannya juga di barisnya sendiri. */
  above?: boolean | "notes";
  dir?: "h" | "v";
  /** Posisi nama baris (khusus h). */
  names?: "left" | "top" | "none";
  /** Baris berjajar ke samping kalau tempatnya lebar (khusus names "top"). */
  across?: boolean;
  /** Ikon di depan nama; namanya jadi rata kiri (khusus names "left"). */
  icon?: (d: D) => ReactNode;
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
  /** Angka di dalam tiap bagian bar bertumpuk. Yang bagiannya terlalu sempit tidak tampil dan tinggal di tooltip (khusus h). */
  inside?: (d: D, key: string) => string;
  /** Keterangan di bawah tiap bagian bar bertumpuk (khusus names "top"). */
  parts?: (d: D, key: string) => string;
  /** Warna barnya, kalau bukan warna utama bab. */
  tone?: string | ((d: D) => string);
  /** Baris yang disorot: true = warna aksen, atau nama tone lain. */
  hot?: (d: D) => boolean | string;
  /** Baris abu-abu, di luar yang dibahas. */
  mute?: (d: D) => boolean;
  /** Sisa bar: polos atau ber-dither, sampai `trackTo`. */
  track?: "flat" | "dither";
  /** Tanpa `track`: sumbunya dipanjangkan sampai sini, misalnya 1 untuk korelasi. */
  trackTo?: number | ((d: D) => number);
  /** Jumlah garis bantu. */
  axis?: number;
  axisLabel?: string;
  axisFormat?: (v: number) => string;
  /** Keterangan di kanan kolom terakhir (khusus v). */
  callouts?: (d: D) => Callout[];
  /** Kurung di bawah baris terakhir yang menandai selisihnya, dari satu nilai ke nilai lain (khusus h, names "left"). */
  between?: { from: number; to: number; text: string };
  /** Baris tooltip. */
  tip?: (d: D) => string[];
  thickness?: number;
  gap?: number;
  height?: number;
};

const read = (d: Row, key: string) => Number((d as Record<string, unknown>)[key] ?? 0);

/** Semua posisi dalam persen 0..100 dari plot. Murni: angka masuk, angka keluar. */
export function layoutBars<D extends Row>(p: BarsProps<D>) {
  const { data, format } = p;
  const shares = p.absolute ? undefined : p.series;
  const key = p.value ?? "value";
  const trackOf = (d: D) => (typeof p.trackTo === "function" ? p.trackTo(d) : (p.trackTo ?? 0));

  const total = (d: D) => (p.series ? sum(p.series.map((s) => read(d, s.key))) : read(d, key));

  let top = shares ? 100 : Math.max(...data.flatMap((d) => [total(d), p.past?.(d) ?? 0, trackOf(d)]), ...(p.refs ?? []).map((r) => r.at));
  const ticks = p.axis ? niceTicks(top, p.axis) : [];
  if (ticks.length) top = ticks[ticks.length - 1];
  const pos = (v: number) => (v / top) * 100;

  const speed = pacer(p.series ? data.flatMap((d) => p.series!.map((s) => read(d, s.key))) : data.map(total));

  const rows = data.map((d, i) => {
    const lit = p.hot?.(d);
    const hot = !!lit;
    const phase = (i * 0.33 + 0.1) % 1;
    const mute = p.mute?.(d) ?? false;
    const unit = shares ? 100 / (total(d) || 1) : 1;
    const parts = p.series
      ? p.series.map((s) => ({ id: s.key, tone: s.tone, value: read(d, s.key), size: read(d, s.key) * unit }))
      : [{ id: key, tone: typeof lit === "string" ? lit : lit ? "accent" : mute ? "mute" : typeof p.tone === "function" ? p.tone(d) : (p.tone ?? "main"), value: read(d, key), size: read(d, key) }];
    let x = 0;
    const segs = parts.filter((s) => s.value > 0).map(({ size, value, ...s }) => ({ ...s, from: pos(x), to: pos((x += size)), speed: speed(value), phase }));
    const end = pos(x);

    /* sisanya berdiri di belakang bar; gradasinya baru mulai di ujung bar */
    const limit = pos(trackOf(d) || top);
    const track = p.track && (p.track === "flat" || limit - end > 0.01)
      ? { to: limit, start: end / limit }
      : undefined;

    return {
      d, hot, mute, segs, track,
      past: p.past && { to: pos(p.past(d)), text: format(p.past(d)) },
      /* angkanya duduk di ujung bar, atau di ujung sisa ber-dither supaya tidak menimpanya */
      label: shares ? undefined : { at: p.track === "dither" ? limit : end, text: p.show?.(d) ?? format(total(d)), note: p.note?.(d), gain: p.gain?.(d) },
      rail: p.rail?.(d),
      callouts: (p.callouts?.(d) ?? []).map((c) => ({ ...c, from: pos(c.from), to: pos(c.to) })),
      lines: p.tip?.(d) ?? (p.series ? p.series.map((s) => `${s.name}: ${format(read(d, s.key))}`) : [format(read(d, key))]),
    };
  });

  const refs = (p.refs ?? []).map((r) => ({ ...r, at: pos(r.at) }));
  return {
    rows,
    refs,
    between: p.between && { text: p.between.text, from: pos(Math.min(p.between.from, p.between.to)), to: pos(Math.max(p.between.from, p.between.to)) },
    /** Ujung terjauh yang terpakai, dalam persen. Di HP sumbunya tidak tampil, jadi chart dilebarkan sampai titik ini penuh. */
    reach: shares ? 100 : Math.max(...rows.flatMap((r) => [r.label?.at ?? 0, r.track?.to ?? 0, r.past?.to ?? 0, pos(trackOf(r.d))]), ...refs.map((r) => r.at)),
    ticks: ticks.map((v) => ({ at: pos(v), text: (p.axisFormat ?? format)(v) })),
  };
}
