import Link from "next/link";
import { chapters, published } from "@/chapters";
import { dict, path, type Lang } from "@/lib/i18n";
import { Chevron } from "./Chevron";
import css from "./site.module.css";

/** Kelima bab di tengah navigasi: berjajar kalau muat (CSS-nya membuka popover ini di tempat), kalau tidak jadi tombol dan daftar. */
export function ChapterNav({ lang, current }: { lang: Lang; current?: number }) {
  const t = dict(lang);
  const now = chapters.find((c) => c.number === current);
  return (
    <nav className={css.chapters} aria-label={t.chapters}>
      <button type="button" className={css.open} popoverTarget="daftar-bab">{now ? now.short[lang] : t.chapters}<Chevron /></button>
      <ol id="daftar-bab" popover="auto" className={`${css.list} ${css.row}`}>
        {chapters.map((c) => (
          <li key={c.number}>
            {published(c, lang)
              ? <Link href={path(lang, c.slug[lang])} aria-current={c === now ? "page" : undefined}><b>{c.number}</b> <span>{c.short[lang]}</span></Link>
              : <span className={css.soon} title={t.soon}><b>{c.number}</b> <span>{c.short[lang]}</span> <small>{t.soon}</small></span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
