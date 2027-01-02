import art from "@/assets/bab/bab-4.webp";
import { Closer } from "@/blocks/Closer";
import { Opener, Summary } from "@/blocks/Opener";
import { Flow, Prose, Quote } from "@/blocks/Text";
import { formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { sum } from "@/lib/scale";
import { hyphenated } from "@/lib/suku";
import { klasterNames } from "../klaster";
import type { ChapterModule } from "../types";
import { faktor, indeks, JAWABAN, kendala } from "./data";
import { Agenda } from "./sections/Agenda";
import { Kesenjangan } from "./sections/Kesenjangan";
import { Layanan } from "./sections/Layanan";
import { Pendanaan } from "./sections/Pendanaan";
import { Tantangan } from "./sections/Tantangan";
import en from "./text.en";
import id, { type Text } from "./text.id";

const texts: Partial<Record<Lang, Text>> = { id: hyphenated(id), en };

/** Urutan isi Bab 4, sama untuk semua bahasa. Kata-katanya di text.*.ts, angkanya di data.ts, tiap subbab di sections/. */
const Bab4: ChapterModule["Page"] = ({ lang, next }) => {
  const t = texts[lang]!;
  const shared = { f: formatter(lang), names: klasterNames[lang] };
  const { f } = shared;
  const { ringkasan, closer } = t;

  return (
    <>
      <Opener art={art} focus="50% 62%" count={[4, 5]} title={t.title} aside={t.aside} />
      <Summary
        title={ringkasan.title}
        text={ringkasan.text}
        stats={[f.share(kendala.internal, sum(JAWABAN)), `${f.num(faktor[0].skor, 2)}/5`, `${f.num(indeks.skor, 2)}/5`].map((value, i) => ({ value, note: ringkasan.stats[i] }))}
      />
      <Flow><Prose>{[ringkasan.left, ringkasan.right]}</Prose></Flow>
      <Quote backdrop={{ src: art.src, from: 0.3 }}>{ringkasan.quote}</Quote>

      <Tantangan t={t.tantangan} faktor={t.faktor} {...shared} />
      <Pendanaan t={t.pendanaan} {...shared} />
      <Layanan t={t.layanan} {...shared} />
      <Kesenjangan t={t.kesenjangan} faktor={t.faktor} {...shared} />
      <Agenda t={t.agenda} {...shared} />

      <Closer {...closer} lang={lang} href={next} backdrop={{ src: art.src, from: 0.3 }} />
    </>
  );
};

const bab4: ChapterModule = {
  langs: Object.keys(texts) as Lang[],
  Page: Bab4,
  art: { tall: art.src },
  description: (lang) => texts[lang]!.ringkasan.text,
  sections: (lang) => {
    const t = texts[lang]!;
    return [t.tantangan, t.pendanaan, t.layanan, t.kesenjangan, t.agenda].map(({ number, title }) => ({ number, title }));
  },
};
export default bab4;
