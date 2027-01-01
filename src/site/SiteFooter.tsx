import Image from "next/image";
import Link from "next/link";
import lemma from "@/assets/logo/lemma.svg";
import { chapters, published } from "@/chapters";
import { Dune } from "@/dither/surfaces";
import { dict, path, type Lang } from "@/lib/i18n";
import css from "./footer.module.css";

const EMAIL = "ditmawa@apps.ipb.ac.id";

/** Penutup situs, selebar layar. Bukitnya sama dengan kartu penutup bab, tapi di sini berjalan. */
export function SiteFooter({ lang }: { lang: Lang }) {
  const { footer: t, owner, draft, soon } = dict(lang);
  return (
    <footer className={css.footer}>
      <Dune seed={0.62} speed={38} drift={1.4} />
      <div className={css.body}>
        <div className={css.title}>
          <p className={css.report}>{t.report}</p>
          <p className={css.name}>{t.name[0]} <span>{t.name[1]}</span></p>
          <p className={css.draft}>{draft}</p>
        </div>
        <address>
          <h2>{owner.join(" ")}</h2>
          <p>{t.address.map((line) => <span key={line}>{line} </span>)}</p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </address>
        <nav aria-labelledby="isi-laporan">
          <h2 id="isi-laporan">{t.contents}</h2>
          <ol>
            {chapters.map((c) => (
              <li key={c.number}>
                {published(c, lang) ? <Link href={path(lang, c.slug[lang])}>{c.title[lang]}</Link> : <span title={soon}>{c.title[lang]}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <nav aria-labelledby="tautan-terkait">
          <h2 id="tautan-terkait">{t.related}</h2>
          <ul>{t.links.map((l) => <li key={l.href}><a href={l.href}>{l.name}</a></li>)}</ul>
        </nav>
      </div>
      <div className={css.base}>
        <a href="https://dilemma-makna.com" className={css.lemma}>{t.with} <Image src={lemma} alt="" /> <b>Lemma</b></a>
        <p>{t.rights}</p>
        <a href="#" className={css.top}>{t.top} <svg viewBox="0 0 10 6" aria-hidden><path d="M0 6h2V4h2V2h2v2h2v2h2V4H8V2H6V0H4v2H2v2H0z" /></svg></a>
      </div>
    </footer>
  );
}
