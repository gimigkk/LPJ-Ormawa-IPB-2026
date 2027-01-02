import art from "@/assets/bab/bab-1.webp";
import wide from "@/assets/bab/bab-1-lebar.webp";
import { foto } from "@/assets/foto/bab-1";
import { Closer } from "@/blocks/Closer";
import { Gallery } from "@/blocks/Gallery";
import { Opener, Summary } from "@/blocks/Opener";
import { Flow, Prose, Quote } from "@/blocks/Text";
import { formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { hyphenated } from "@/lib/suku";
import { klasterNames } from "../klaster";
import type { ChapterModule } from "../types";
import { PELAPOR, POSISI, TERDAFTAR } from "./data";
import { Cakupan } from "./sections/Cakupan";
import { Fakultas } from "./sections/Fakultas";
import { Jumlah } from "./sections/Jumlah";
import { Komposisi } from "./sections/Komposisi";
import { Lintas } from "./sections/Lintas";
import { Skala } from "./sections/Skala";
import en from "./text.en";
import id, { type Text } from "./text.id";

const texts: Partial<Record<Lang, Text>> = { id: hyphenated(id), en };

/** Urutan isi Bab 1, sama untuk semua bahasa. Kata-katanya di text.*.ts, angkanya di data.ts, tiap subbab di sections/. */
const Bab1: ChapterModule["Page"] = ({ lang, next }) => {
  const t = texts[lang]!;
  const shared = { f: formatter(lang), names: klasterNames[lang] };
  const { f } = shared;
  const { ringkasan, potret, closer } = t;

  return (
    <>
      <Opener art={art} wide={wide} focus="50% 45%" count={[1, 5]} title={t.title} aside={t.aside} />
      <Summary
        title={ringkasan.title}
        text={ringkasan.text}
        stats={[f.num(TERDAFTAR), f.num(POSISI), f.share(PELAPOR, TERDAFTAR)].map((value, i) => ({ value, note: ringkasan.stats[i] }))}
      />
      <Flow><Prose>{[ringkasan.left, ringkasan.right].flat()}</Prose></Flow>
      <Quote backdrop={{ src: art.src }}>{ringkasan.quote}</Quote>

      <Jumlah t={t.jumlah} {...shared} />
      <Komposisi t={t.komposisi} {...shared} />
      <Skala t={t.skala} {...shared} />
      <Fakultas t={t.fakultas} {...shared} />
      <Lintas t={t.lintas} {...shared} />
      <Cakupan t={t.cakupan} {...shared} />

      <Gallery
        {...potret}
        photos={(["seminar", "sidang", "tanam", "biofarm", "simakrama"] as const).map((k) => ({ ...potret.photos[k], ...foto[k] }))}
      />
      <Closer {...closer} lang={lang} href={next} backdrop={{ src: art.src }} />
    </>
  );
};

const bab1: ChapterModule = {
  langs: Object.keys(texts) as Lang[],
  Page: Bab1,
  art: { tall: art.src, wide: wide.src },
  description: (lang) => texts[lang]!.ringkasan.text,
  sections: (lang) => {
    const t = texts[lang]!;
    return [t.jumlah, t.komposisi, t.skala, t.fakultas, t.lintas, t.cakupan].map(({ number, title }) => ({ number, title }));
  },
};
export default bab1;
