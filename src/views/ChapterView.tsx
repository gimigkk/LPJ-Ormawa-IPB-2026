import type { Chapter } from "@/chapters";
import { dict, type Lang } from "@/lib/i18n";
import { SiteFooter } from "@/site/SiteFooter";
import { SiteHeader } from "@/site/SiteHeader";
import css from "./view.module.css";

/** Halaman satu bab, dipakai semua bahasa. */
export function ChapterView({ lang, chapter }: { lang: Lang; chapter: Chapter }) {
  const { Page } = chapter.module!;
  return (
    <div data-theme={chapter.theme}>
      <a className={css.skip} href="#isi">{dict(lang).skip}</a>
      <SiteHeader lang={lang} chapter={chapter} />
      <main id="isi" className={css.chapter}>
        <Page lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
