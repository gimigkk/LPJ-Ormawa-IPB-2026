import Link from "next/link";
import { dict, languages, path, type Lang } from "@/lib/i18n";
import css from "./site.module.css";

/** Pilihan bahasa, menuju halaman yang sama (`slugs`) di bahasa lain. */
export function LanguageNav({ lang, slugs }: { lang: Lang; slugs?: Record<Lang, string> }) {
  const t = dict(lang);
  return (
    <nav aria-label={t.language}>
      <ul className={css.languages}>
        {languages.map(({ code, name, ready }) => (
          <li key={code}>
            {ready
              ? <Link href={path(code, slugs?.[code])} hrefLang={code} lang={code} aria-label={name} title={name} aria-current={code === lang ? "true" : undefined}>{code.toUpperCase()}</Link>
              : <span className={css.soon} title={`${name}: ${t.soon.toLowerCase()}`}>{code.toUpperCase()} <small>{t.soon}</small></span>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
