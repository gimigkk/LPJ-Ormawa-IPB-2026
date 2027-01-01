import { chapters, published } from "@/chapters";
import { dict, path, type Lang } from "@/lib/i18n";
import { ChapterLink } from "./ChapterLink";
import { Chevron } from "./Chevron";
import { SectionLinks, SectionNumber, type Item } from "./SectionNav";
import css from "./site.module.css";

/**
 * Kelima bab di tengah navigasi: berjajar kalau muat (CSS-nya membuka popover ini di tempat), kalau tidak jadi tombol dan daftar.
 * Di HP tombol ini satu-satunya: nomor subbabnya ikut di tombol, dan subbab bab ini ada di dalam daftarnya.
 */
export function ChapterNav({ lang, current, sections }: { lang: Lang; current?: number; sections?: Item[] }) {
  const t = dict(lang);
  const now = chapters.find((c) => c.number === current);
  return (
    <nav className={css.chapters} aria-label={t.chapters}>
      <button type="button" className={css.open} popoverTarget="daftar-bab">{now ? now.short[lang] : t.chapters}{sections && <SectionNumber items={sections} />}<Chevron /></button>
      <ol id="daftar-bab" popover="auto" className={`${css.list} ${css.row}`}>
        {chapters.map((c) => (
          <li key={c.number}>
            {published(c, lang)
              ? <ChapterLink href={path(lang, c.slug[lang])} art={c.module?.art} aria-current={c === now ? "page" : undefined}><b>{c.number}</b> <span>{c.short[lang]}</span></ChapterLink>
              : <span className={css.soon} title={t.soon}><b>{c.number}</b> <span>{c.short[lang]}</span> <small>{t.soon}</small></span>}
            {c === now && sections && <ol className={css.nested} aria-label={t.sections}><SectionLinks items={sections} /></ol>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
