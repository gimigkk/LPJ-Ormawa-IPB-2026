"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Chevron } from "./Chevron";
import css from "./site.module.css";

export type Item = { id: string; number: string; title: string };

type Spy = { at: number; heard: Set<() => void>; stop: () => void };
const spies = new Map<string, Spy>(); // semua penunjuk di navigasi berbagi satu pengamat

function listen(ids: string, hear: () => void) {
  let spy = spies.get(ids);
  if (!spy) {
    const passed = new Set<Element>();
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) passed[isIntersecting ? "add" : "delete"](target);
        made.at = passed.size - 1;
        made.heard.forEach((run) => run());
      },
      { rootMargin: "99999px 0px -69% 0px" }, // semua yang puncaknya sudah lewat sepertiga atas layar
    );
    const made: Spy = { at: -1, heard: new Set(), stop: () => watcher.disconnect() };
    ids.split(",").forEach((id) => {
      const section = document.getElementById(id);
      if (section) watcher.observe(section);
    });
    spies.set(ids, (spy = made));
  }
  const { heard, stop } = spy;
  heard.add(hear);
  return () => {
    heard.delete(hear);
    if (heard.size) return;
    stop();
    spies.delete(ids);
  };
}

/** Subbab yang sedang dibaca; undefined selama masih di pembuka bab. */
function useReading(items: Item[]) {
  const ids = items.map((it) => it.id).join();
  const at = useSyncExternalStore(useCallback((hear: () => void) => listen(ids, hear), [ids]), () => spies.get(ids)?.at ?? -1, () => -1);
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
