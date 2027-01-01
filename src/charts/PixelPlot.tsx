"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Dither, rampOf } from "@/dither/Dither";
import { mark } from "@/ui/mark";
import { seekable } from "@/ui/seek";
import { PAD, PixelCanvas } from "./pixels.canvas";
import type { layoutPixels } from "./pixels.layout";
import css from "./pixels.module.css";

type View = ReturnType<typeof layoutPixels>;
export type PixelPlotProps = Pick<View, "trend" | "ticks" | "groups"> & {
  dots: (Pick<View["dots"][number], "x" | "y" | "rank" | "star"> & { hidden: boolean; title: string; lines: string[] })[];
  /** Judul kedua sumbu. */
  axes: { x: string; y: string };
  /** Tulisan di samping titik yang ditonjolkan. */
  star: { name: string; note: string };
  children: ReactNode;
};

const DOWN = 3; // tinggi kotak di tombol kelompok
const UNIT = 6; // px

/** Panggung <Pixels />: kanvasnya, mark tiap data untuk tooltip, dan tombol kelompok yang sekaligus legenda. */
export function PixelPlot({ dots, trend, ticks, groups, axes, star, children }: PixelPlotProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const plot = useRef<PixelCanvas>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const focus = over ?? picked;

  useEffect(() => {
    const stage = canvas.current!.parentElement!;
    const plane = field.current!;
    const spots = [...plane.querySelectorAll<HTMLElement>("[data-mark]")];
    const name = plane.querySelector<HTMLElement>("[data-star]");
    const tone = (key: string) => rampOf(stage, key);
    const ink = (key: string) => getComputedStyle(stage).getPropertyValue(`--${key}`).trim();

    const made = (plot.current = new PixelCanvas(canvas.current!, {
      dots, trend,
      colors: { groups: groups.map((g) => tone(g.tone).slice(...g.shades)), star: tone("accent").slice(1, 4), hollow: ink("mute"), faint: ink("mute-solid"), ink: ink("main"), text: ink("text") },
      placed: ({ top, right, cell, seats }) => {
        plane.style.inset = `${top}px ${right}px ${PAD.bottom - 1}px ${PAD.left - 1}px`;
        dots.forEach((q, i) => {
          const grow = q.star ? 1 : 0;
          const side = `${(1 + 2 * grow) * cell - 1}px`;
          Object.assign(spots[i].style, { left: `${(seats[i][0] - grow) * cell}px`, bottom: `${(seats[i][1] - grow) * cell}px`, width: side, height: side });
          if (!q.star || !name) return;
          const [x, far] = [(seats[i][0] + 0.5) * cell, 1.5 * cell + 6];
          const left = x - far > name.offsetWidth; // kalau muat, di kirinya: lebih sepi
          Object.assign(name.style, { left: `${left ? x - far : x + far}px`, bottom: `${(seats[i][1] + 0.5) * cell}px`, translate: `${left ? "-100%" : "0"} 50%` });
        });
      },
    }));
    seekable(stage, (x, y) => spots[made.at(x, y)] ?? null);
    /* yang aktif ditandai Tooltip dengan data-on, dari kursor maupun keyboard */
    const watch = new MutationObserver(() => made.point(spots.findIndex((s) => s.hasAttribute("data-on"))));
    watch.observe(plane, { subtree: true, attributeFilter: ["data-on"] });
    return () => {
      watch.disconnect();
      made.destroy();
    };
  }, [dots, trend, groups]);

  useEffect(() => plot.current?.aim(focus), [focus]);

  return (
    <div className={css.pixels}>
      <div className={css.stage} data-seek="">
        <canvas ref={canvas} width={0} height={0} className={css.canvas} aria-hidden />
        <div ref={field} className={css.field}>
          {ticks.x.map((t) => <i key={t.text} className={css.tickX} style={{ left: `${t.at}%` }}><span>{t.text}</span></i>)}
          {ticks.y.map((t) => <i key={t.text} className={css.tickY} style={{ bottom: `${t.at}%` }}><span>{t.text}</span></i>)}
          <svg className={css.trend} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <line x1={trend.x1} y1={100 - trend.y1} x2={trend.x2} y2={100 - trend.y2} />
          </svg>
          <span className={css.axisX}>{axes.x}</span>
          <span className={css.axisY}>{axes.y}</span>
          {dots.map((q, i) => <i key={i} className={css.spot} {...mark(q.title, q.lines, i === 0)} />)}
          <span className={css.star} data-star="" data-off={(focus !== null && dots.find((q) => q.star)?.rank !== focus) || undefined} aria-hidden>{star.name} <small>{star.note}</small></span>
        </div>
      </div>
      <div className={css.side}>
        {children}
        <ul className={css.picks}>
          {groups.map((g, i) => (
            <li key={g.name}>
              <button
                type="button"
                className={css.pick}
                aria-pressed={i === picked}
                onClick={() => setPicked(i === picked ? null : i)}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setOver(i); }}
                onPointerLeave={() => setOver(null)}
              >
                <span>{g.name}</span>
                <b>{g.count}</b>
                <i style={{ width: Math.ceil(g.count / DOWN) * UNIT, height: DOWN * UNIT }}>
                  <Dither tone={g.tone} shades={g.shades} speed={g.speed} swell={0.24} spread={0.9} shape={{ type: "units", down: DOWN, from: 0, to: g.count }} wave={{ base: 0.5, along: 0, skew: 0, amp: 0 }} />
                </i>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
