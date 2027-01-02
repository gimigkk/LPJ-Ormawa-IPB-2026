"use client";

import { useEffect, useRef } from "react";
import { seek } from "./seek";
import css from "./tooltip.module.css";

const GRACE = 120; // ms, supaya pindah antar-mark tidak berkedip
const TOP = 76; // px, di bawah navigasi atas
const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const markAt = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>("[data-mark]") : null);
const groupOf = (mark: Element) => mark.closest("[data-marks]");

/** Satu tooltip untuk semua chart, dipasang sekali di layout. Chart cukup memakai mark() dari ui/mark. */
export function Tooltip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!;
    let active: HTMLElement | null = null;
    let leaving = 0;
    let pointing = false; // dibuka dengan kursor atau jari, bukan keyboard

    function activate(next: HTMLElement | null) {
      if (next === active) return;
      if (active) {
        active.removeAttribute("data-on");
        groupOf(active)?.removeAttribute("data-hot");
      }
      if (next) {
        next.setAttribute("data-on", "");
        groupOf(next)?.setAttribute("data-hot", "");
        box.children[0].textContent = next.dataset.mark!;
        box.children[1].textContent = next.dataset.tip!;
      }
      box.toggleAttribute("data-show", !!next);
      active = next;
    }
    function cancel() {
      clearTimeout(leaving);
      leaving = 0;
    }
    function hide() {
      cancel();
      activate(null);
    }
    function show(mark: HTMLElement, x: number, y: number) {
      cancel();
      activate(mark);
      const { offsetWidth: w, offsetHeight: h } = box;
      const above = y - h - 14;
      const left = Math.min(innerWidth - w - 8, Math.max(8, x - w / 2));
      box.style.transform = `translate(${Math.round(left)}px, ${Math.round(above < TOP ? y + 20 : above)}px)`;
    }
    function showAt(mark: HTMLElement) {
      pointing = false;
      const r = mark.getBoundingClientRect();
      show(mark, r.left + r.width / 2, r.top);
    }

    const point = (e: PointerEvent) => {
      const near = seek(e.target, e.clientX, e.clientY);
      const mark = near === undefined ? markAt(e.target) : near;
      pointing = true;
      if (mark) show(mark, e.clientX, e.clientY);
      else if (e.type === "pointerdown") hide();
      else if (active && !leaving) leaving = window.setTimeout(hide, GRACE);
    };
    const focus = (e: FocusEvent) => {
      const mark = markAt(e.target);
      if (mark && mark === e.target && mark.matches(":focus-visible")) showAt(mark);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return hide();
      const mark = markAt(e.target);
      const group = mark && groupOf(mark);
      if (!group || !STEP[e.key]) return;
      e.preventDefault();
      const all = [...group.querySelectorAll<HTMLElement>("[data-mark]")].filter((m) => m.getClientRects().length); // yang tidak tampil di lebar ini dilewati
      const next = all[(all.indexOf(mark) + STEP[e.key] + all.length) % all.length];
      mark.tabIndex = -1;
      next.tabIndex = 0;
      next.focus();
      showAt(next);
    };

    const blur = () => { if (!pointing) hide(); }; // sentuhan di mark kedua juga melepas fokus mark pertama, sesudah tooltipnya pindah
    const scroll = () => { if (pointing) hide(); };

    const stop = new AbortController();
    const { signal } = stop;
    document.addEventListener("pointermove", point, { signal, passive: true });
    document.addEventListener("pointerdown", point, { signal, passive: true });
    document.addEventListener("scroll", scroll, { signal, passive: true });
    document.addEventListener("focusin", focus, { signal });
    document.addEventListener("focusout", blur, { signal });
    document.addEventListener("keydown", key, { signal });
    return () => {
      cancel();
      stop.abort();
    };
  }, []);

  return (
    <div ref={ref} className={css.tip} aria-hidden>
      <b />
      <span />
    </div>
  );
}
