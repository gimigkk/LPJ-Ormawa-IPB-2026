import { published, type Chapter } from "@/chapters";
import { dict, languages, path, type Lang } from "@/lib/i18n";
import { LanguageLink } from "./LanguageLink";
import css from "./site.module.css";

/** Pilihan bahasa, menuju bab yang sama di bahasa lain. Yang babnya belum diterjemahkan tampil redup. */
export function LanguageNav({ lang, chapter }: { lang: Lang; chapter?: Chapter }) {
  const t = dict(lang);
  return (
    <nav aria-label={t.language}>
      <ul className={css.languages}>
        {languages.map(({ code, name }) => (
          <li key={code}>
            {!chapter || published(chapter, code)
              ? <LanguageLink href={path(code, chapter?.slug[code])} hrefLang={code} lang={code} aria-label={name} title={name} aria-current={code === lang ? "true" : undefined}>{code.toUpperCase()}</LanguageLink>
              : <span className={css.soon} title={`${name}: ${t.soon.toLowerCase()}`}>{code.toUpperCase()} <small>{t.soon}</small></span>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
