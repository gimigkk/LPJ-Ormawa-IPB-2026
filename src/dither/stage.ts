/**
 * Panggung: satu requestAnimationFrame untuk semua kanvas di halaman.
 * Yang jauh dari layar tidak dihitung maupun digambar. Gelombang jalan 30 fps.
 */
import { getMotion, onMotion } from "@/lib/motion";
import { compile, pack, render, type Compiled, type Shape, type Wave } from "./engine";

const BEAT = 1000 / 30; // ms
const WAVELENGTH = 150; // px CSS antar puncak

export type TextureOptions = {
  ramp: string[];
  shape?: Shape;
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

const byHost = new Map<Element, Set<Texture>>();
const each = (run: (t: Texture) => void) => byHost.forEach((set) => set.forEach(run));

let observers: { size: ResizeObserver; view: IntersectionObserver } | undefined;
function watch() {
  if (observers) return observers;
  const watchDpr = () =>
    matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change", () => { each((t) => t.resize()); watchDpr(); }, { once: true });
  watchDpr();
  onMotion(wake);
  return (observers = {
    size: new ResizeObserver((entries) => entries.forEach((e) => byHost.get(e.target)?.forEach((t) => t.resize()))),
    view: new IntersectionObserver((entries) => entries.forEach((e) => byHost.get(e.target)?.forEach((t) => t.see(e.isIntersecting))), { rootMargin: "160px" }),
  });
}

let frame = 0;
let last = 0;
let beat = 0;
function wake() {
  if (frame) return;
  last = performance.now();
  frame = requestAnimationFrame(tick);
}
function tick(now: number) {
  const dt = Math.min(0.1, Math.max(0, now - last) / 1000);
  last = now;
  const onBeat = now - beat >= BEAT - 2;
  if (onBeat) beat = now;
  const flow = getMotion() === "flow";
  let busy = false;
  each((t) => { if (t.step(dt, onBeat, flow)) busy = true; });
  frame = busy ? requestAnimationFrame(tick) : 0;
}

/** Satu kanvas dither yang mengisi induknya. */
export class Texture {
  private host: HTMLElement;
  private colors: Uint32Array;
  private levels: number;
  private tex?: Compiled;
  private image?: ImageData;
  private pixels?: Uint32Array;
  private visible = false;
  private stale = true;
  private travel = 0;
  private gain = 0;
  private entered = 0; // 0..1
  private wave = 1; // panjang gelombang dalam px

  constructor(private canvas: HTMLCanvasElement, private o: TextureOptions) {
    this.host = canvas.parentElement!;
    this.colors = pack(o.ramp);
    this.levels = o.ramp.length;
    this.entered = o.enter && getMotion() === "flow" ? 0 : 1;
    if (!byHost.has(this.host)) byHost.set(this.host, new Set());
    byHost.get(this.host)!.add(this);
    const { size, view } = watch();
    size.observe(this.host);
    view.observe(this.host);
  }

  resize() {
    this.stale = true;
    if (this.visible) this.build();
  }

  see(visible: boolean) {
    this.visible = visible;
    if (!visible) return;
    if (this.stale) this.build();
    wake();
  }

  private build() {
    this.stale = false;
    const { cell: size = 2, shape, spread, wave } = this.o;
    const dpr = devicePixelRatio || 1;
    const cell = Math.max(1, Math.round(size * dpr)) / dpr; // jatuh pas di piksel layar, juga saat zoom 125%
    const cols = Math.ceil(this.host.offsetWidth / cell - 0.01);
    const rows = Math.ceil(this.host.offsetHeight / cell - 0.01);
    if (cols < 1 || rows < 1) {
      this.tex = undefined;
      this.canvas.hidden = true;
      return;
    }
    this.canvas.hidden = false;
    this.wave = Math.max(8 * cell, WAVELENGTH);
    this.tex = compile({ cols, rows, shape, spread, wave, levels: this.levels, wavelength: this.wave / cell });
    this.canvas.width = cols;
    this.canvas.height = rows;
    this.canvas.style.width = `${cols * cell}px`;
    this.canvas.style.height = `${rows * cell}px`;
    this.image = new ImageData(cols, rows);
    this.pixels = new Uint32Array(this.image.data.buffer);
    this.draw();
    wake();
  }

  private draw() {
    if (!this.tex) return;
    render(this.tex, this.pixels!, this.colors, this.travel, this.gain, -((1 - this.entered) ** 3));
    this.canvas.getContext("2d", { willReadFrequently: true })!.putImageData(this.image!, 0, 0); // kanvas kecil, lebih murah di CPU
  }

  /** Satu langkah waktu; true kalau masih perlu frame berikutnya. */
  step(dt: number, onBeat: boolean, flow: boolean) {
    const { speed = 0, swell = 0.13, enter = 0 } = this.o;
    const entering = this.entered < 1;
    if (!this.visible || !this.tex || !(speed || entering)) return false;
    if (entering) this.entered = flow ? Math.min(1, this.entered + (dt * 1000) / enter) : 1;
    const target = flow && speed ? swell : 0;
    if (!this.gain && !target && !entering) return false;
    this.gain += (target - this.gain) * Math.min(1, dt * 4);
    if (Math.abs(target - this.gain) < 0.003) this.gain = target;
    this.travel = (this.travel + (speed * dt) / this.wave) % 1;
    if (onBeat || entering || !this.gain) this.draw();
    return this.gain > 0 || target > 0 || this.entered < 1;
  }

  destroy() {
    const set = byHost.get(this.host);
    set?.delete(this);
    if (set?.size) return;
    byHost.delete(this.host);
    observers?.size.unobserve(this.host);
    observers?.view.unobserve(this.host);
  }
}
