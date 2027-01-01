import { chapters, published, type Chapter } from "@/chapters";
import { dict, path, type Lang } from "@/lib/i18n";
import { SiteFooter } from "@/site/SiteFooter";
import { SiteHeader } from "@/site/SiteHeader";
import css from "./view.module.css";

/** Halaman satu bab, dipakai semua bahasa. */
export function ChapterView({ lang, chapter }: { lang: Lang; chapter: Chapter }) {
  const { Page } = chapter.module!;
  const next = chapters.find((c) => c.number === chapter.number + 1);
  return (
    <div data-theme={chapter.theme}>
      <a className={css.skip} href="#isi">{dict(lang).skip}</a>
      <SiteHeader lang={lang} chapter={chapter} />
      <main id="isi" className={css.chapter}>
        <Page lang={lang} next={next && { theme: next.theme, href: published(next, lang) ? path(lang, next.slug[lang]) : undefined }} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
