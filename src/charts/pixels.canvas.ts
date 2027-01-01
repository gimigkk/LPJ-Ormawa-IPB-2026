import { BAYER, TAU } from "@/dither/engine";
import { join, NEXT, NOW, REST, wake, type Actor } from "@/dither/stage";
import { pile, seat } from "./pixels.layout";

export const PAD = { left: 46, bottom: 50, gap: 6 }; // ruang angka sumbu, dan jarak plot ke histogram (px)
const SMALL = 5; // kotak kecil di histogram, termasuk celahnya
const SQUARE = 8; // kotak di plot
const NARROW = 300; // plot di bawah ini pakai kotak lebih kecil
const REACH = 22; // jarak kursor ke kotak yang masih dianggap kena
const WAVE = { length: 22, speed: 35, swell: 0.24 }; // panjang dalam kotak, laju dalam px per detik

type Point = [number, number];
/** Tiga tempat satu data: di plot, di histogram atas, dan di histogram kanan. */
type Places = { p: Point; x: Point; y: Point };
type Dot = { x: number; y: number; rank: number; star: boolean; hidden: boolean };
type Item = { q: Dot; to: Places; from: Places; now: Places; out: boolean; glow: number; wait: number };

export type PixelOptions = {
  dots: Dot[];
  trend: { x1: number; y1: number; x2: number; y2: number };
  colors: { groups: string[][]; star: string[]; hollow: string; faint: string; ink: string; text: string };
  /** Dipanggil setelah kisinya diketahui, untuk menempatkan sumbu dan label di atas kanvas. */
  placed: (at: { top: number; right: number; cell: number; seats: Point[] }) => void;
};

/** Ukuran yang jatuh pas di piksel layar, juga saat zoom 125%. */
const snap = (v: number) => Math.max(1, Math.round(v * devicePixelRatio)) / devicePixelRatio;
const copy = (at: Places): Places => ({ p: [...at.p], x: [...at.x], y: [...at.y] });

/** Warna satu kotak: pola Bayer ditambah gelombang yang lewat. */
const shade = (ramp: string[], x: number, y: number, travel: number, gain: number) => {
  const t = 0.5 + 0.9 * (BAYER[((y & 3) << 2) | (x & 3)] - 0.5) + gain * Math.sin(TAU * ((x + y) / WAVE.length - travel));
  return ramp[Math.max(0, Math.min(ramp.length - 1, Math.round((ramp.length - 1) * t)))];
};

/** Plot sebar dan kedua histogram tepinya di satu kanvas. Posisinya dalam px dari pojok kiri bawah plot. */
export class PixelCanvas implements Actor {
  private host: HTMLElement;
  private ctx: CanvasRenderingContext2D;
  private items: Item[] = [];
  private seats: Point[] = [];
  private W = 0;
  private H = 0;
  private cell = SQUARE;
  private small = SMALL;
  private per = 3; // lebar satu lajur histogram, dalam kotak
  private ready = false;
  private visible = false;
  private begun = false;
  private clock = 0; // ms sejak mulai bergerak masuk
  private travel = 0;
  private gain = 0;
  private focus: number | null = null;
  private active = -1;

  constructor(private canvas: HTMLCanvasElement, private o: PixelOptions) {
    this.host = canvas.parentElement!;
    this.ctx = canvas.getContext("2d")!;
    this.destroy = join(this.host, this);
  }
  destroy: () => void;

  see(visible: boolean) {
    this.visible = visible;
    if (visible && !this.ready) this.build();
    if (visible) wake();
  }
  resize() {
    this.build();
  }

  private build() {
    const [w, h] = [this.host.clientWidth, this.host.clientHeight];
    this.ready = w > 0 && h > 0;
    if (!this.ready) return;
    const { dots, trend, placed } = this.o;
    const small = (this.small = snap(SMALL));
    /* ruang histogram mengikuti tumpukan tertingginya; ruang yang bertambah bisa mengubah tumpukan, jadi diulang */
    let [top, right] = [0, 0];
    for (let grew = true; grew;) {
      [this.W, this.H] = [w - PAD.left - right, h - PAD.bottom - top];
      this.per = this.W < NARROW ? 4 : 3;
      const [a, b] = [pile(dots, "x", this.W / small, this.per), pile(dots, "y", this.H / small, this.per)].map((p) => p.rows * small + PAD.gap + 2);
      grew = a > top || b > right;
      [top, right] = [Math.max(top, a), Math.max(right, b)];
    }
    const { W, H } = this;
    const cell = (this.cell = snap(W < NARROW ? SQUARE * 0.75 : SQUARE));
    this.seats = seat(dots, W / cell, H / cell);

    this.canvas.width = Math.round(w * devicePixelRatio);
    this.canvas.height = Math.round(h * devicePixelRatio);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;

    const old = this.items;
    const spots = this.stack();
    this.items = dots.map((q, i) => {
      const to: Places = { p: this.seats[i].map((v) => v * cell) as Point, ...spots[i] };
      const line = trend.y1 + ((trend.y2 - trend.y1) * (q.x - trend.x1)) / (trend.x2 - trend.x1 || 1);
      const from: Places = { p: [to.p[0], (line / 100) * H], x: [to.x[0], H + PAD.gap], y: [W + PAD.gap, to.y[1]] }; // berangkat dari garis tren
      const out = old[i]?.out ?? false;
      return { q, to, from, now: copy(out ? to : from), out, glow: old[i]?.glow ?? 1, wait: q.x * 6 };
    });
    placed({ top, right, cell, seats: this.seats });
    this.draw();
    wake();
  }
  /** Letak tiap kotak di kedua histogram; kelompok yang dipilih turun ke dasar. */
  private stack() {
    const { small, W, H, per, focus } = this;
    const { dots } = this.o;
    const [x, y] = [pile(dots, "x", W / small, per, focus), pile(dots, "y", H / small, per, focus)];
    return dots.map((_, i) => ({
      x: [x.at[i][0] * small, H + PAD.gap + x.at[i][1] * small] as Point,
      y: [W + PAD.gap + y.at[i][1] * small, y.at[i][0] * small] as Point,
    }));
  }

  /** Tonjolkan satu kelompok; null = semua. */
  aim(rank: number | null) {
    if (rank === this.focus) return;
    this.focus = rank;
    if (!this.ready) return;
    this.stack().forEach((spot, i) => Object.assign(this.items[i].to, spot));
    wake();
  }
  /** Tandai satu data; -1 = tidak ada. */
  point(i: number) {
    if (i === this.active) return;
    this.active = i;
    if (this.ready) this.draw();
  }
  /** Data di bawah kursor: kotak histogram yang kena persis, atau kotak plot terdekat. */
  at(clientX: number, clientY: number) {
    if (!this.ready) return -1;
    const b = this.host.getBoundingClientRect();
    const [x, y] = [clientX - b.left - PAD.left, b.bottom - clientY - PAD.bottom];
    const half = this.small / 2;
    let [best, near] = [-1, REACH];
    this.items.forEach(({ q, to }, i) => {
      if (this.focus !== null && q.rank !== this.focus) return;
      const edge = [to.x, to.y].some((s) => Math.max(Math.abs(s[0] + half - x), Math.abs(s[1] + half - y)) <= half);
      const gap = edge ? -1e3 : Math.hypot(to.p[0] + this.cell / 2 - x, to.p[1] + this.cell / 2 - y) - (q.star ? this.cell : 0);
      if (gap < near) [near, best] = [gap, i];
    });
    return best;
  }

  step(dt: number, onBeat: boolean, flow: boolean) {
    if (!this.visible || !this.ready) return REST;
    if (!this.begun) {
      if (flow && !this.host.closest("[data-in]")) return NEXT; // menunggu Reveal
      this.begun = true;
    }
    this.clock += dt * 1000;
    const moving = this.move(dt, flow);
    const target = flow ? WAVE.swell : 0;
    const waving = this.gain > 0 || target > 0;
    this.gain += (target - this.gain) * Math.min(1, dt * 4);
    if (Math.abs(target - this.gain) < 0.003) this.gain = target;
    this.travel = (this.travel + (WAVE.speed * dt) / (WAVE.length * this.cell)) % 1;
    if (moving || (waving && onBeat)) this.draw();
    return moving ? NOW : waving ? NEXT : REST;
  }
  /** true selama masih ada yang berpindah. */
  private move(dt: number, flow: boolean) {
    const ease = (rate: number) => (flow ? 1 - Math.exp(-dt * rate) : 1);
    let busy = false;
    const toward = (v: number, to: number, k: number, eps: number) => {
      if (v === to) return v;
      busy = true;
      return k === 1 || Math.abs(to - v) < eps ? to : v + (to - v) * k;
    };
    for (const it of this.items) {
      if (!it.out) {
        busy = true;
        it.out = !flow || this.clock >= it.wait;
        if (!it.out) continue;
      }
      it.glow = toward(it.glow, this.focus === null || it.q.rank === this.focus ? 1 : 0.12, ease(12), 0.01);
      for (const k of ["p", "x", "y"] as const) for (const a of [0, 1] as const) it.now[k][a] = toward(it.now[k][a], it.to[k][a], ease(9), 0.2);
    }
    return busy;
  }

  private draw() {
    const { ctx, canvas, cell, small, travel, gain, items, seats } = this;
    const { groups, star, hollow, faint, ink, text } = this.o.colors;
    const k = devicePixelRatio;
    const line = snap(1);
    const box = (x: number, y: number, wide: number, high: number, color: string, alpha = 1) => {
      const [a, b] = [Math.round(wide * k), Math.round(high * k)];
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(Math.round((x + PAD.left) * k), canvas.height - Math.round((y + PAD.bottom) * k) - b, a, b);
    };
    const ring = (x: number, y: number, w: number, thick: number, color: string, alpha?: number) => {
      for (const [a, b, c, d] of [[x, y, w, thick], [x, y + w - thick, w, thick], [x, y, thick, w], [x + w - thick, y, thick, w]]) box(a, b, c, d, color, alpha);
    };
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    items.forEach(({ q, now, out, glow }, i) => {
      if (!out) return;
      for (const [x, y] of [now.x, now.y]) {
        const color = q.star ? star[1] : q.hidden ? faint : shade(groups[q.rank], Math.round(x / small), Math.round(y / small), travel, gain);
        box(x, y, small - line, small - line, color, glow);
      }
      const [x, y] = now.p;
      const [a, b] = seats[i];
      if (q.hidden) ring(x, y, cell - line, line * 1.5, hollow, glow);
      else if (!q.star) box(x, y, cell - line, cell - line, shade(groups[q.rank], a, b, travel, gain), glow);
      else for (let m = -1; m <= 1; m++) for (let n = -1; n <= 1; n++) box(x + m * cell, y + n * cell, cell - line, cell - line, shade(star, a + m, b + n, travel * 2, gain * 1.7), glow);
    });
    const on = items[this.active];
    if (!on?.out) return;
    const [x, y] = on.now.p;
    const pad = (on.q.star ? cell : 0) + 3;
    box(x + cell / 2, 0, line, Math.max(0, y - pad), ink, 0.4);
    box(0, y + cell / 2, Math.max(0, x - pad), line, ink, 0.4);
    ring(x - pad, y - pad, cell - line + pad * 2, line * 2, text);
    for (const [a, b] of [on.now.x, on.now.y]) box(a - 2, b - 2, small + 3, small + 3, text);
  }
}
