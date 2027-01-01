"use client";

import { useEffect, useState } from "react";
import { Chevron } from "./Chevron";
import css from "./site.module.css";

export type Item = { id: string; number: string; title: string };

/** Subbab yang sedang dibaca; undefined selama masih di pembuka bab. */
function useReading(items: Item[]) {
  const [at, setAt] = useState(-1);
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

  return items[at] as Item | undefined;
}

/** Isi daftar subbab. Dipakai di popovernya sendiri, dan di HP di dalam daftar bab. */
export function SectionLinks({ items }: { items: Item[] }) {
  const now = useReading(items);
  return items.map((it) => (
    <li key={it.id}>
      <a href={`#${it.id}`} aria-current={it === now ? "location" : undefined} onClick={(e) => e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()}>
        <b>{it.number}</b> <span>{it.title}</span>
      </a>
    </li>
  ));
}

/** Nomor subbab yang sedang dibaca, misalnya "2.3". */
export function SectionNumber({ items }: { items: Item[] }) {
  const now = useReading(items);
  return now && <b key={now.id} className={css.here} title={now.title}>{now.number}</b>;
}

/** Nomor subbab yang sedang dibaca, di pojok navigasi atas. Diklik: daftar semua subbab. Di HP digabung ke ChapterNav. */
export const SectionNav = ({ label, name, items }: { label: string; name: string; items: Item[] }) => (
  <nav className={css.sections} aria-label={label}>
    <button type="button" className={css.open} popoverTarget="daftar-subbab">
      {name} <SectionNumber items={items} /><Chevron />
    </button>
    <ol id="daftar-subbab" popover="auto" className={css.list}><SectionLinks items={items} /></ol>
  </nav>
);
