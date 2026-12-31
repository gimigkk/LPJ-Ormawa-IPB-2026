"use client";

import { useEffect, useRef, useState } from "react";
import { Chevron } from "./Chevron";
import css from "./site.module.css";

type Item = { id: string; number: string; title: string };

/** Nomor subbab yang sedang dibaca, di pojok navigasi atas. Diklik: daftar semua subbab. */
export function SectionNav({ label, name, items }: { label: string; name: string; items: Item[] }) {
  const [at, setAt] = useState(-1);
  const list = useRef<HTMLOListElement>(null);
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
      <button type="button" className={css.open} popoverTarget="daftar-subbab" title={now?.title}>
        <span className={now && css.word}>{name}</span>{now && <b key={at}>{now.number}</b>}<Chevron />
      </button>
      <ol ref={list} id="daftar-subbab" popover="auto" className={css.list}>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={i === at ? "location" : undefined} onClick={() => list.current?.hidePopover()}>
              <b>{it.number}</b> <span>{it.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
