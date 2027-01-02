import Link from "next/link";
import type { Chapter } from "@/chapters";
import { dict, path, type Lang } from "@/lib/i18n";
import { anchor } from "@/ui/rich";
import { ChapterNav } from "./ChapterNav";
import { Glass } from "./Glass";
import { LanguageNav } from "./LanguageNav";
import { Logo } from "./Logo";
import { SectionNav } from "./SectionNav";
import css from "./site.module.css";

/** Navigasi kaca yang mengambang di atas halaman: bab di tengah, subbab dan bahasa di pojok kanan. */
export function SiteHeader({ lang, chapter }: { lang: Lang; chapter?: Chapter }) {
  const t = dict(lang);
  const sections = chapter?.module?.sections(lang).map((s) => ({ ...s, id: anchor(s.number) }));
  return (
    <Glass className={css.bar} data-over={chapter && ""}>
      <Link href={path(lang)} className={css.brand} title={t.siteName}>
        <Logo className={css.logo} />
        <span>{t.owner[0]} <b>{t.owner[1]}</b></span>
      </Link>
      <ChapterNav lang={lang} current={chapter?.number} sections={sections} />
      <div className={css.corner}>
        {sections && <SectionNav label={t.sections} name={t.section} items={sections} />}
        <LanguageNav lang={lang} chapter={chapter} />
      </div>
    </Glass>
  );
}
