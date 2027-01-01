import type { Metadata } from "next";
import { dict, languages, path } from "@/lib/i18n";
import { Document } from "@/views/Document";
import css from "@/views/view.module.css";

export const metadata: Metadata = { title: dict("id").notFound };

/** Berkas 404-nya cuma satu untuk semua alamat, jadi kedua bahasa tampil berurutan. */
export default function NotFound() {
  return (
    <Document lang="id">
      <main data-theme="blue" className={css.lost}>
        {languages.map(({ code }, i) => {
          const t = dict(code);
          const Title = i ? "h2" : "h1";
          return (
            <section key={code} lang={code}>
              <Title>{t.notFound}</Title>
              <p>{t.notFoundHint}</p>
              <a href={path(code)}>{t.goHome}</a>
            </section>
          );
        })}
      </main>
    </Document>
  );
}
