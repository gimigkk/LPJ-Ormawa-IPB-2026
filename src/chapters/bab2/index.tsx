import art from "@/assets/bab/bab-2.webp";
import { Closer } from "@/blocks/Closer";
import { Opener, Summary } from "@/blocks/Opener";
import { Flow, Prose, Quote } from "@/blocks/Text";
import { formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { hyphenated } from "@/lib/suku";
import { klasterNames } from "../klaster";
import type { ChapterModule } from "../types";
import { PARTISIPASI, REALISASI, RENCANA, TOTAL_DANA } from "./data";
import { Biaya } from "./sections/Biaya";
import { Dana } from "./sections/Dana";
import { Kaitan } from "./sections/Kaitan";
import { Ragam } from "./sections/Ragam";
import { Realisasi } from "./sections/Realisasi";
import { Sdg } from "./sections/Sdg";
import { Skala } from "./sections/Skala";
import en from "./text.en";
import id, { type Text } from "./text.id";

const texts: Partial<Record<Lang, Text>> = { id: hyphenated(id), en };

/** Urutan isi Bab 2, sama untuk semua bahasa. Kata-katanya di text.*.ts, angkanya di data.ts, tiap subbab di sections/. */
const Bab2: ChapterModule["Page"] = ({ lang, next }) => {
  const t = texts[lang]!;
  const shared = { f: formatter(lang), names: klasterNames[lang] };
  const { f } = shared;
  const { ringkasan, closer } = t;

  return (
    <>
      <Opener art={art} focus="50% 74%" count={[2, 5]} title={t.title} aside={t.aside} />
      <Summary
        title={ringkasan.title}
        text={ringkasan.text}
        stats={[f.share(REALISASI, RENCANA), f.num(PARTISIPASI), f.rupiah(TOTAL_DANA)].map((value, i) => ({ value, note: ringkasan.stats[i] }))}
      />
      <Flow><Prose>{[ringkasan.left, ringkasan.right]}</Prose></Flow>
      <Quote backdrop={{ src: art.src }}>{ringkasan.quote}</Quote>

      <Realisasi t={t.realisasi} {...shared} />
      <Skala t={t.skala} {...shared} />
      <Ragam t={t.ragam} orgs={t.orgs} {...shared} />
      <Sdg t={t.sdg} {...shared} />
      <Dana t={t.dana} orgs={t.orgs} {...shared} />
      <Biaya t={t.biaya} {...shared} />
      <Kaitan t={t.kaitan} {...shared} />

      <Closer {...closer} lang={lang} href={next} backdrop={{ src: art.src }} />
    </>
  );
};

const bab2: ChapterModule = {
  langs: Object.keys(texts) as Lang[],
  Page: Bab2,
  art: { tall: art.src },
  description: (lang) => texts[lang]!.ringkasan.text,
  sections: (lang) => {
    const t = texts[lang]!;
    return [t.realisasi, t.skala, t.ragam, t.sdg, t.dana, t.biaya, t.kaitan].map(({ number, title }) => ({ number, title }));
  },
};
export default bab2;
