import Link from "next/link";
import { dict, path, type Lang } from "@/lib/i18n";
import { MotionToggle } from "./MotionToggle";
import { SectionNav } from "./SectionNav";
import css from "./site.module.css";

/** Navigasi atas. Di halaman bab, tengahnya berisi daftar subbab. */
export function SiteHeader({ lang, sections }: { lang: Lang; sections?: { id: string; number: string; title: string }[] }) {
  const t = dict(lang);
  return (
    <div className={css.top}>
      <div className={css.bar}>
        <Link href={path(lang)} className={css.brand}>{t.siteName}</Link>
        {sections && <SectionNav label={t.sections} items={sections} />}
        <MotionToggle on={t.motionOn} off={t.motionOff} />
      </div>
    </div>
  );
}
