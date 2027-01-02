/**
 * Panggung: satu detak untuk semua kanvas dither di halaman.
 * Yang jauh dari layar tidak dihitung maupun digambar. Detaknya 30 kali per detik; di antaranya panggung tidur,
 * supaya layar 144 Hz tidak ikut membangunkan halaman 144 kali per detik.
 */
import { calm } from "@/lib/calm";
import { getMotion, onMotion } from "@/lib/motion";
import { compile, pack, render, type Shape, type Wave } from "./engine";
import { flow, type Flow } from "./flow";
import { hills, type Hills, type Moment } from "./hills";

const BEAT = 1000 / 30 - 2; // ms; detaknya jatuh di frame pertama sesudah ini
const WAVELENGTH = 150; // px CSS antar puncak

export type TextureOptions = {
  ramp: string[];
  shape?: Shape | Hills | Flow;
  wave?: Wave;
  spread?: number;
  /** ukuran satu sel (px) */
  cell?: number;
  /** px per detik; 0 = diam */
  speed?: number;
  /** tinggi gelombang */
  swell?: number;
  /** ms; saat pertama terlihat, tekstur tersingkap dari warna pertama ramp */
  enter?: number;
};

/** Kapan perlu digerakkan lagi: tidak usah, di detak berikutnya, atau tiap frame. */
export const REST = 0, NEXT = 1, NOW = 2;
export type Need = typeof REST | typeof NEXT | typeof NOW;

/** Satu kanvas di panggung. */
export type Actor = {
  host: Element;
  /** Baca ukuran di sini, sebelum ada yang menulis ke halaman. */
  measure?: () => void;
  resize: () => void;
  /** Terlihat, atau hampir (160 px dari layar). */
  see: (visible: boolean) => void;
  /** Satu langkah waktu, dalam detik. */
  step: (dt: number, onBeat: boolean, flow: boolean) => Need;
};

/*
 * Satu halaman punya ratusan tekstur, dan tiap elemen yang diawasi dihitung browser di setiap frame.
 * Jadi yang diawasi terus cuma kartunya; teksturnya baru diawasi satu per satu selama kartunya dekat.
 */
const CARD = "figure, article, header, footer, [data-reveal]";
const cards = new Map<Element, Set<Actor>>();
const byHost = new Map<Element, Set<Actor>>();
const on = (target: Element) => [...(byHost.get(target) ?? [])];
const shown = new Set<Actor>(); // yang terlihat, atau hampir

/** Semua mengukur dulu, baru semua menulis; kalau bergantian, browsernya menata ulang halaman untuk tiap kanvas. */
function resize(all: Actor[]) {
  all.forEach((a) => a.measure?.());
  all.forEach((a) => a.resize());
}

function show(t: Actor, visible: boolean) {
  shown[visible ? "add" : "delete"](t);
  t.see(visible);
}

let observers: { size: ResizeObserver; view: IntersectionObserver; near: IntersectionObserver } | undefined;
function watch() {
  if (observers) return observers;
  const watchDpr = () =>
    matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change", () => { resize([...byHost.values()].flatMap((set) => [...set])); watchDpr(); }, { once: true });
  watchDpr();
  onMotion(wake);
  const size = new ResizeObserver((entries) => resize(entries.flatMap((e) => on(e.target))));
  const view = new IntersectionObserver((entries) => entries.forEach((e) => on(e.target).forEach((t) => show(t, e.isIntersecting))), { rootMargin: "160px" });
  const near = new IntersectionObserver((entries) => entries.forEach((e) => cards.get(e.target)?.forEach((t) => {
    for (const o of [size, view]) o[e.isIntersecting ? "observe" : "unobserve"](t.host);
    if (!e.isIntersecting) show(t, false);
  })), { rootMargin: "1000px" });
  return (observers = { size, view, near });
}

const put = (map: Map<Element, Set<Actor>>, key: Element, t: Actor) => { map.set(key, (map.get(key) ?? new Set()).add(t)); };
const drop = (map: Map<Element, Set<Actor>>, key: Element, t: Actor) => {
  map.get(key)?.delete(t);
  return !map.get(key)?.size && map.delete(key);
};

/** Ikut panggung. Mengembalikan cara keluarnya. */
export function join(t: Actor) {
  const { size, view, near } = watch();
  const card = t.host.closest(CARD) ?? t.host;
  put(cards, card, t);
  put(byHost, t.host, t);
  near.unobserve(card); // supaya dikabari lagi, kalau kartunya sudah diawasi sebelum tekstur ini datang
  near.observe(card);
  return () => {
    shown.delete(t);
    if (drop(cards, card, t)) near.unobserve(card);
    if (drop(byHost, t.host, t)) for (const o of [size, view]) o.unobserve(t.host);
  };
}

let frame = 0;
let nap = 0;
let last = 0;
let beat = 0;
let due = 0; // detak yang dituju saat tidur; 0 = tidak sedang menuju detak
let stamp = 0; // waktu frame sebelumnya
let chained = false; // frame ini langsung menyusul frame sebelumnya
let gap = 1000 / 60; // ms antar-frame di layar ini, diukur dari dua frame yang berurutan
export function wake() {
  if (frame) return;
  if (!nap) last = performance.now();
  clearTimeout(nap);
  nap = due = 0;
  frame = requestAnimationFrame(tick);
}
function tick(time: number) {
  if (chained) gap = Math.max(4, Math.min(gap, time - stamp));
  stamp = time;
  const now = Math.max(time, due); // Chrome bisa memberi frame yang waktunya sudah lewat, padahal tampilnya di detak yang dituju
  const dt = Math.min(0.1, Math.max(0, now - last) / 1000);
  last = now;
  const onBeat = now - beat >= BEAT;
  if (onBeat) beat = now;
  const flow = getMotion() === "flow";
  let need = REST as Need;
  shown.forEach((t) => { need = Math.max(need, t.step(dt, onBeat, flow)) as Need; });
  chained = need === NOW || (need === NEXT && !onBeat);
  frame = chained ? requestAnimationFrame(tick) : 0;
  due = 0;
  if (!need || chained) return;
  const slot = now + Math.ceil(BEAT / gap) * gap;
  nap = window.setTimeout(() => { wake(); due = slot; }, Math.max(0, slot - gap / 2 - performance.now())); // bangun di tengah-tengah, tepat sebelum frame yang dituju
}

/** Satu kanvas dither yang mengisi induknya. */
export class Texture implements Actor {
  readonly host: HTMLElement;
  private colors: Uint32Array;
  private levels: number;
  private paint?: (out: Uint32Array, colors: Uint32Array, now: Moment) => void;
  private image?: ImageData;
  private pixels?: Uint32Array;
  private stale = false; // perlu digambar ulang di ukuran baru
  private room = [0, 0]; // ukuran induknya, px
  private built = ""; // ukuran terakhir yang digambar
  private shown = ""; // keadaan yang terakhir digambar
  travel = 0;
  time = 0; // detik bergerak
  gain = 0;
  entered = 0; // 0..1
  private wave = 1; // panjang gelombang dalam px

  constructor(private canvas: HTMLCanvasElement, private o: TextureOptions) {
    this.host = canvas.parentElement!;
    this.colors = pack(o.ramp);
    this.levels = o.ramp.length;
    this.entered = o.enter && getMotion() === "flow" ? 0 : 1;
    this.destroy = join(this);
  }

  measure() {
    this.room = [this.host.offsetWidth, this.host.offsetHeight];
  }

  /** Digambar sekarang kalau terlihat; kalau belum, selagi browsernya santai, supaya tidak menyendat saat akhirnya terlihat. */
  resize() {
    const now = `${this.room} ${devicePixelRatio}`;
    if (now === this.built) return;
    this.built = now;
    this.stale = true;
    if (shown.has(this)) this.build();
    else calm(() => { if (this.stale) this.build(); });
  }

  see(visible: boolean) {
    if (!visible) return;
    if (this.stale) this.build();
    wake();
  }

  private build() {
    this.stale = false;
    const { cell: fine = 2, shape, spread, wave } = this.o;
    const dpr = devicePixelRatio || 1;
    const cell = Math.max(1, Math.round(fine * dpr)) / dpr; // jatuh pas di piksel layar, juga saat zoom 125%
    const [cols, rows] = this.room.map((side) => Math.ceil(side / cell - 0.01));
    if (cols < 1 || rows < 1) {
      this.paint = undefined;
      this.canvas.hidden = true;
      return;
    }
    this.canvas.hidden = false;
    this.wave = Math.max(8 * cell, WAVELENGTH);
    const size = { cols, rows, levels: this.levels, wavelength: this.wave / cell };
    if (shape?.type === "hills") this.paint = hills({ ...size, ...shape });
    else if (shape?.type === "flow") this.paint = flow({ ...size, ...shape, spread, pace: (this.o.speed ?? 0) / cell });
    else {
      const tex = compile({ ...size, shape, spread, wave });
      this.paint = (out, colors, now) => render(tex, out, colors, now.travel, now.gain, -((1 - now.entered) ** 3));
    }
    this.canvas.width = cols;
    this.canvas.height = rows;
    this.canvas.style.width = `${cols * cell}px`;
    this.canvas.style.height = `${rows * cell}px`;
    this.image = new ImageData(cols, rows);
    this.pixels = new Uint32Array(this.image.data.buffer);
    this.shown = "";
    this.draw();
    if (shown.has(this)) wake();
  }

  private draw() {
    if (!this.paint) return;
    const { shape } = this.o;
    const moved = shape?.type === "flow" || (shape?.type === "hills" && shape.drift) ? this.time : 0;
    const state = `${Math.floor(this.travel * 256)} ${this.gain} ${this.entered} ${moved}`; // semua yang menentukan gambarnya
    if (state === this.shown) return;
    this.shown = state;
    this.paint(this.pixels!, this.colors, this);
    this.canvas.getContext("2d", { willReadFrequently: true })!.putImageData(this.image!, 0, 0); // kanvas kecil, lebih murah di CPU
  }

  step(dt: number, onBeat: boolean, flow: boolean) {
    const { speed = 0, swell = 0.13, enter = 0 } = this.o;
    const entering = this.entered < 1;
    if (!this.paint || !(speed || entering)) return REST;
    if (entering) this.entered = flow ? Math.min(1, this.entered + (dt * 1000) / enter) : 1;
    const target = flow && speed ? swell : 0;
    if (!this.gain && !target && !entering) return REST;
    this.gain += (target - this.gain) * (1 - Math.exp(-4 * dt));
    if (Math.abs(target - this.gain) < 0.003) this.gain = target;
    this.travel = (this.travel + (speed * dt) / this.wave) % 1;
    if (swell) this.time += dt * (this.gain / swell); // melambat dan berhenti bersama gelombangnya
    if (onBeat || entering || !this.gain) this.draw();
    if (this.entered < 1) return NOW;
    return this.gain || target ? NEXT : REST;
  }

  destroy: () => void;
}
