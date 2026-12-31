import Link from "next/link";
import { dict, path, type Lang } from "@/lib/i18n";
import { Glass } from "./Glass";
import { Logo } from "./Logo";
import { MotionToggle } from "./MotionToggle";
import { SectionNav } from "./SectionNav";
import css from "./site.module.css";

/** Navigasi kaca yang mengambang di atas halaman. Di halaman bab, tengahnya berisi daftar subbab. */
export function SiteHeader({ lang, sections }: { lang: Lang; sections?: { id: string; number: string; title: string }[] }) {
  const t = dict(lang);
  return (
    <Glass className={css.bar}>
      <Link href={path(lang)} className={css.brand} title={t.siteName}>
        <Logo className={css.logo} />
        <span>{t.owner[0]} <b>{t.owner[1]}</b></span>
      </Link>
      {sections && <SectionNav label={t.sections} items={sections} />}
      <MotionToggle on={t.motionOn} off={t.motionOff} />
    </Glass>
  );
}
