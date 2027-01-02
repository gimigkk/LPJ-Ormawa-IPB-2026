import art from "@/assets/bab/bab-3.webp";
import { Closer } from "@/blocks/Closer";
import { Opener, Summary } from "@/blocks/Opener";
import { Flow, Prose, Quote } from "@/blocks/Text";
import { formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { sum } from "@/lib/scale";
import { hyphenated } from "@/lib/suku";
import { klasterNames } from "../klaster";
import type { ChapterModule } from "../types";
import { frekuensi, INDEKS, partisipasi, PELAPOR } from "./data";
import { Digital } from "./sections/Digital";
import { Intensitas } from "./sections/Intensitas";
import { Kaitan } from "./sections/Kaitan";
import { Manfaat } from "./sections/Manfaat";
import { Medsos } from "./sections/Medsos";
import { Mitra } from "./sections/Mitra";
import en from "./text.en";
import id, { type Text } from "./text.id";

const texts: Partial<Record<Lang, Text>> = { id: hyphenated(id), en };

/** Urutan isi Bab 3, sama untuk semua bahasa. Kata-katanya di text.*.ts, angkanya di data.ts, tiap subbab di sections/. */
const Bab3: ChapterModule["Page"] = ({ lang, next }) => {
  const t = texts[lang]!;
  const shared = { f: formatter(lang), names: klasterNames[lang] };
  const { f } = shared;
  const { ringkasan, closer, partners } = t;

  return (
    <>
      <Opener art={art} focus="50% 30%" count={[3, 5]} title={t.title} aside={t.aside} />
      <Summary
        title={ringkasan.title}
        text={ringkasan.text}
        stats={[
          f.share(sum(frekuensi.map((d) => d.sedang + d.sering)), PELAPOR), `${f.num(INDEKS, 2)}/5`, f.share(partisipasi.sangat + partisipasi.meningkat, PELAPOR),
        ].map((value, i) => ({ value, note: ringkasan.stats[i] }))}
      />
      <Flow><Prose>{[ringkasan.left, ringkasan.right]}</Prose></Flow>
      <Quote backdrop={{ src: art.src }}>{ringkasan.quote}</Quote>

      <Intensitas t={t.intensitas} {...shared} />
      <Mitra t={t.mitra} partners={partners} {...shared} />
      <Manfaat t={t.manfaat} partners={partners} {...shared} />
      <Kaitan t={t.kaitan} {...shared} />
      <Medsos t={t.medsos} {...shared} />
      <Digital t={t.digital} {...shared} />

      <Closer {...closer} lang={lang} href={next} backdrop={{ src: art.src }} />
    </>
  );
};

const bab3: ChapterModule = {
  langs: Object.keys(texts) as Lang[],
  Page: Bab3,
  art: { tall: art.src },
  description: (lang) => texts[lang]!.ringkasan.text,
  sections: (lang) => {
    const t = texts[lang]!;
    return [t.intensitas, t.mitra, t.manfaat, t.kaitan, t.medsos, t.digital].map(({ number, title }) => ({ number, title }));
  },
};
export default bab3;
