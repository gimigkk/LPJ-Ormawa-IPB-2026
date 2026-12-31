"use client";

import { useEffect, useRef, useState } from "react";
import css from "./site.module.css";

type Item = { id: string; number: string; title: string };

/** Subbab yang sedang dibaca, di tengah navigasi atas. Diklik: daftar semua subbab. */
export function SectionNav({ label, items }: { label: string; items: Item[] }) {
  const [at, setAt] = useState(-1);
  const list = useRef<HTMLDivElement>(null);
  const ids = items.map((it) => it.id).join();

  useEffect(() => {
    const passed = new Set<Element>();
    const spy = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) passed[isIntersecting ? "add" : "delete"](target);
        setAt(passed.size - 1);
      },
      { rootMargin: "99999px 0px -69% 0px" }, // semua yang puncaknya sudah lewat sepertiga atas layar
    );
    ids.split(",").forEach((id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
    return () => spy.disconnect();
  }, [ids]);

  const now = items[at];
  return (
    <nav className={css.sections} aria-label={label}>
      <button type="button" className={css.now} popoverTarget="daftar-subbab">
        <span key={at}>{now ? <><b>{now.number}</b> {now.title}</> : label}</span>
        <svg viewBox="0 0 10 6" aria-hidden><path d="M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2H4V4H2V2H0z" /></svg>
      </button>
      <div ref={list} id="daftar-subbab" popover="auto" className={css.list}>
        <ol>
          {items.map((it, i) => (
            <li key={it.id}>
              <a href={`#${it.id}`} aria-current={i === at ? "location" : undefined} onClick={() => list.current?.hidePopover()}>
                <b>{it.number}</b> <span>{it.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
