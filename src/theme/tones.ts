/**
 * Satu-satunya tempat warna. Komponen cuma menyebut peran ("main", "accent", "deep"), bukan hex,
 * jadi satu komponen bisa dipakai di bab mana pun dengan ganti `data-theme`.
 */
export type Tone = {
  /** warna dither, terang ke gelap */
  ramp: string[];
  /** teks di atas kertas */
  ink: string;
  /** titik legenda */
  solid: string;
  /** teks di atas `solid` */
  on: string;
};
const t = (ramp: string[], ink: string, solid = ramp[ramp.length - 2], on = "#ffffff"): Tone => ({ ramp, ink, solid, on });

/* sorotan di bab biru, hijau, dan ungu: berhenti di oranye tua, karena ujung cokelat kelihatan kusam di sebelah warna itu */
const amber = t(["#fdeecb", "#f8cd82", "#eea136", "#d97706", "#c2620a"], "#854d0e", "#d97706");
/** Warna utama bab emas, sama dengan batang di buku: kuning pucat sampai cokelat tua. */
const rust = t(["#fef3c7", "#fbc14a", "#f59e0b", "#d97706", "#b45309", "#78350f"], "#78350f", "#c2620a");
const yellow = t(["#fef9c3", "#fde047", "#facc15", "#ca8a04", "#a16207"], "#854d0e", "#eab308", "#0f172a");
const bronze = t(["#c2620a", "#9a4a0c", "#78350f", "#5a270b"], "#78350f", "#92400e");
/** Abu-abu yang sedikit condong ke warna babnya; abu kebiruan di sebelah hijau kelihatan ungu. */
const grey = (ramp: string[], ink: string) => t(ramp, ink, ramp[2], "#0f172a");
const sky = t(["#e0f0ff", "#a5caf4", "#5ba0e8", "#2b7bd3"], "#0a4ea0", "#5ba0e8", "#0f172a");
const blue = t(["#dbeafe", "#5ba0e8", "#0066cc", "#0a3a82", "#071770"], "#071770", "#0066cc");

/** Kertas, teks, dan garis: sama di semua bab. tip = teks kedua di tooltip, yang latarnya --text. */
export const NEUTRAL = { text: "#0f172a", muted: "#5b6b82", line: "#dfe2e7", paper: "#ffffff", tip: "#d5dde9" };

/** Ilustrasi pucat di belakang isi: abu-abu netral, sama di semua bab. */
export const PRINT = ["transparent", "#f5f5f5", "#ebebeb", "#e0e0e0"];

export const SHARED = {
  /* identitas klaster, tetap sama di chart mana pun */
  Wilayah: t(["#8b80ea", "#5b4fd6", "#4338ca", "#312e81"], "#312e81", "#4338ca"),
  UKM: t(["#fbbf77", "#d97706", "#b45309", "#7c2d12"], "#7c2d12", "#b45309"),
  Komunitas: t(["#ddd6fe", "#b3a1f7", "#a78bfa", "#7c5ce0"], "#5b3fc4", "#a78bfa", "#0f172a"),
  OMDA: t(["#fbcfe0", "#f29ab8", "#ea6f9a", "#be3a6b"], "#9d1f50", "#ea6f9a", "#0f172a"),
  Pusat: t(["#7dd3c8", "#2a9d8f", "#0f766e", "#0b4f4a"], "#0b4f4a", "#0f766e"),
  IOMS: t(["#fef08a", "#fde047", "#eab308", "#a16207"], "#854d0e", "#eab308", "#0f172a"),
};

/**
 * accent2: sorotan kedua yang sekeluarga dengan accent, untuk dua hal yang sama-sama disorot dan berdampingan.
 * mute: yang di luar sorotan.
 * step1..step4: kategori berurut (jarang ke sering).
 * deep: latar tua panel dan banner, selalu aman untuk teks putih.
 * heat: heatmap. Empat warna muda untuk nilai di bawah tengah skala (angkanya --ink), empat warna tua untuk sisanya (angkanya putih).
 */
export const THEMES = {
  blue: {
    ink: "#071770", soft: "#eaf1fd", main: blue, accent: amber, accent2: bronze, mute: grey(["#e2e8f0", "#cbd5e1", "#94a3b8"], "#64748b"),
    heat: t(["#eaf3fe", "#d3e5fc", "#b5d3f8", "#93bdf1", "#2a72c8", "#0f5fb8", "#0a3a82", "#071a5e"], "#0a3a82"),
    step1: t(["#eaf3fe", "#cfe3fb", "#a5caf4"], "#0a3a82", "#cfe3fb", "#071770"),
    step2: t(["#8bbdf0", "#5ba0e8", "#2b7bd3"], "#0a4ea0", "#1f6fc4"),
    step3: t(["#2b7bd3", "#0066cc", "#0a4ea0"], "#0a4ea0", "#0a4ea0"),
    step4: t(["#0a3a82", "#092873", "#071770"], "#071770"),
    deep: t(["#0f2690", "#122c9c", "#1637ab", "#1f47c4"], "#ffffff"),
  },
  green: {
    ink: "#064e3b", soft: "#e7f6ee", main: t(["#d1fae5", "#52b788", "#027a48", "#065f46", "#064e3b"], "#064e3b", "#027a48"), accent: amber, accent2: bronze, mute: grey(["#e1e8e4", "#c2ccc6", "#8a9a91"], "#5a6a62"),
    heat: t(["#e8faf1", "#cdf2df", "#a9e4c6", "#82d2ab", "#1f7f53", "#046a41", "#065038", "#04342a"], "#065038"),
    step1: t(["#e3fbef", "#c3f3da", "#9ae3bf"], "#065f46", "#c3f3da", "#064e3b"),
    step2: t(["#86d3ae", "#52b788", "#2c9566"], "#03683e", "#1f8457"),
    step3: t(["#2c9566", "#027a48", "#065f46"], "#065f46", "#03683e"),
    step4: t(["#065f46", "#064e3b", "#043528"], "#064e3b"),
    deep: t(["#064334", "#065040", "#07604a", "#0a7657"], "#ffffff"),
  },
  purple: {
    ink: "#312e81", soft: "#f0effe", main: t(["#ede9fe", "#a596ec", "#6455d4", "#4338ca", "#312e81"], "#312e81", "#4338ca"), accent: amber, accent2: bronze, mute: grey(["#e7e5ef", "#cdc9dc", "#9993ad"], "#635d78"),
    heat: t(["#f1eefe", "#ded7fd", "#c6bbf8", "#aa9bf0", "#6f5fdc", "#5445c8", "#3f35ad", "#27226b"], "#312e81"),
    step1: t(["#ede9fe", "#ddd6fe", "#c4b5fd"], "#4338ca", "#ddd6fe", "#312e81"),
    step2: t(["#9b8ae0", "#7c6ae6", "#5842bd"], "#5842bd", "#7361d6"),
    step3: t(["#5842bd", "#4338ca", "#312e81"], "#312e81", "#4338ca"),
    step4: t(["#3a33a5", "#312e81", "#1e1b4b"], "#1e1b4b"),
    deep: t(["#26216f", "#2e2885", "#38319d", "#4a41bd"], "#ffffff"),
  },
  gold: {
    ink: "#78350f", soft: "#fdf4df", main: rust, accent: blue, accent2: sky, mute: t(["#f0efed", "#d6d3d0", "#a8a29e", "#78716c", "#57524e"], "#625c57", "#8b857f"),
    heat: t(["#fef6df", "#fce8b6", "#fad486", "#f5ba52", "#a8590c", "#8a450d", "#6b310e", "#451a03"], "#74350f"),
    step1: t(["#fffbeb", "#fef3c7", "#fde68a"], "#854d0e", "#fef3c7", "#78350f"),
    step2: t(["#fcd34d", "#fbbf24", "#f59e0b"], "#854d0e", "#fbbf24", "#451a03"),
    step3: t(["#e58a0a", "#c2620a", "#9a4a0c"], "#92400e", "#a34f0b"),
    step4: t(["#92400e", "#78350f", "#451a03"], "#78350f"),
    deep: t(["#5f2307", "#6c2a08", "#7e340b", "#953f0d"], "#ffffff"),
  },
  maroon: {
    ink: "#6b0f2a", soft: "#fcedf0", main: t(["#ffe4e6", "#f08a98", "#c92a4b", "#8f1239", "#5a0c26"], "#6b0f2a", "#c92a4b"), accent: yellow, accent2: amber, mute: grey(["#ece4e6", "#d5c9cc", "#a49498"], "#6e5f63"),
    heat: t(["#fff0f2", "#fed9de", "#fbbcc6", "#f49bab", "#c43352", "#a01c40", "#7a1236", "#4a0a20"], "#7d1035"),
    step1: t(["#fff1f2", "#fecdd3", "#fda4af"], "#8f1239", "#fecdd3", "#5a0c26"),
    step2: t(["#f08a98", "#e0576b", "#c43352"], "#a51c40", "#b92a49"),
    step3: t(["#c92a4b", "#a51c40", "#8f1239"], "#8f1239", "#a51c40"),
    step4: t(["#8f1239", "#6b0f2a", "#45081c"], "#6b0f2a"),
    deep: t(["#5d0c27", "#6f1031", "#86153c", "#a3214c"], "#ffffff"),
  },
};
export type ThemeName = keyof typeof THEMES;

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Luminans WCAG (0 hitam .. 1 putih). */
const luminance = (hex: string) =>
  channels(hex)
    .map((v) => v / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);

/** Kontras WCAG dua warna, 1..21. */
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const mix = (a: string, b: string, k: number) => {
  const to = channels(b);
  return `#${channels(a).map((v, i) => Math.round(v + (to[i] - v) * k).toString(16).padStart(2, "0")).join("")}`;
};

/** Warna angka di dalam bar: putih, atau warna bab yang dituakan kalau itu yang lebih terbaca di tengah ramp-nya. */
export function inside({ ramp }: Tone, ink: string) {
  const mid = ramp[Math.floor(ramp.length / 2)];
  const dark = mix(ink, "#000000", 0.45);
  return contrast("#ffffff", mid) >= contrast(dark, mid) ? "#ffffff" : dark;
}

/** Tuakan warna sampai teks putih di atasnya terbaca (4,5:1). */
export function underWhite(hex: string, dark: string) {
  let out = hex;
  for (let k = 0.02; k <= 1 && contrast(out, "#ffffff") < 4.5; k += 0.02) out = mix(hex, dark, k);
  return out;
}
