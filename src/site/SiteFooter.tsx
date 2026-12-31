import Link from "next/link";
import { chapters } from "@/chapters";
import { dict, path, type Lang } from "@/lib/i18n";
import css from "./site.module.css";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = dict(lang);
  return (
    <footer className={css.footer}>
      <div>
        <p className={css.owner}>{t.siteTitle}</p>
        <p>{t.owner.join(" ")}</p>
        <p className={css.draft}>{t.draft}</p>
      </div>
      <nav aria-label={t.chapters}>
        <ol>
          {chapters.map((c) => (
            <li key={c.number}>
              {c.module ? <Link href={path(lang, c.slug[lang])}>{c.title[lang]}</Link> : <span>{c.title[lang]}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </footer>
  );
}
