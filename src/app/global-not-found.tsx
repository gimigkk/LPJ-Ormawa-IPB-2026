import type { Metadata } from "next";
import { dict, path } from "@/lib/i18n";
import { Document } from "@/views/Document";
import css from "@/views/view.module.css";

const t = dict("id");
export const metadata: Metadata = { title: t.notFound };

export default function NotFound() {
  return (
    <Document lang="id">
      <main data-theme="blue" className={css.lost}>
        <h1>{t.notFound}</h1>
        <p>{t.notFoundHint}</p>
        <a href={path("id")}>{t.goHome}</a>
      </main>
    </Document>
  );
}
