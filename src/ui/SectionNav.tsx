"use client";

import { useEffect, useRef, useState } from "react";
import css from "./site.module.css";

/** Daftar subbab di navigasi atas; yang sedang dibaca ditandai. */
export function SectionNav({ label, items }: { label: string; items: { id: string; number: string; title: string }[] }) {
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);
  const ids = items.map((it) => it.id).join();

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach(({ isIntersecting, target }) => setActive((now) => (isIntersecting ? target.id : now === target.id ? "" : now))),
      { rootMargin: "-30% 0px -69% 0px" }, // satu garis di sepertiga atas layar
    );
    ids.split(",").forEach((id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
    return () => spy.disconnect();
  }, [ids]);

  /* di HP daftarnya bisa digeser: bawa yang aktif ke tengah */
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (link) nav.current!.scrollTo({ left: link.offsetLeft - (nav.current!.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav ref={nav} className={css.sections} aria-label={label}>
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`} title={it.title} aria-label={`${it.number} ${it.title}`} aria-current={it.id === active ? "location" : undefined}>{it.number}</a>
      ))}
    </nav>
  );
}
