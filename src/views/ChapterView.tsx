import type { Chapter } from "@/chapters";
import { dict, type Lang } from "@/lib/i18n";
import { anchor } from "@/ui/rich";
import { SiteFooter } from "@/ui/SiteFooter";
import { SiteHeader } from "@/ui/SiteHeader";
import css from "./view.module.css";

/** Halaman satu bab, dipakai semua bahasa. */
export function ChapterView({ lang, chapter }: { lang: Lang; chapter: Chapter }) {
  const { Page, sections } = chapter.module!;
  return (
    <div data-theme={chapter.theme}>
      <a className={css.skip} href="#isi">{dict(lang).skip}</a>
      <SiteHeader lang={lang} sections={sections(lang).map((s) => ({ ...s, id: anchor(s.number) }))} />
      <main id="isi" className={css.chapter}>
        <Page lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
