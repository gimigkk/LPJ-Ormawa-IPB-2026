import art from "@/assets/bab/bab-5.webp";
import { Closer } from "@/blocks/Closer";
import { Opener, Summary } from "@/blocks/Opener";
import { Flow, Prose, Quote } from "@/blocks/Text";
import { formatter } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { sum } from "@/lib/scale";
import { hyphenated } from "@/lib/suku";
import { klasterNames } from "../klaster";
import type { ChapterModule } from "../types";
import { BERPRESTASI, PELAPOR, pilar, PRESTASI, profil, rekap } from "./data";
import { Konsentrasi } from "./sections/Konsentrasi";
import { Sebaran } from "./sections/Sebaran";
import { Sorotan } from "./sections/Sorotan";
import { Unggulan } from "./sections/Unggulan";
import en from "./text.en";
import id, { type Text } from "./text.id";

const texts: Partial<Record<Lang, Text>> = { id: hyphenated(id), en };

/** Urutan isi Bab 5, sama untuk semua bahasa. Kata-katanya di text.*.ts, angkanya di data.ts, tiap subbab di sections/. */
const Bab5: ChapterModule["Page"] = ({ lang }) => {
  const t = texts[lang]!;
  const shared = { f: formatter(lang), names: klasterNames[lang] };
  const { num, pct, share } = shared.f;
  const { ringkasan, closer } = t;
  const program = num(sum(pilar.map((d) => d.n)));
  const { fondasi, jejaring, prestasi } = closer.recap;

  return (
    <>
      <Opener art={art} focus="50% 40%" count={[5, 5]} title={t.title} aside={t.aside} />
      <Summary
        title={ringkasan.title}
        text={ringkasan.text}
        stats={[num(PRESTASI), share(BERPRESTASI, PELAPOR), program].map((value, i) => ({ value, note: ringkasan.stats[i] }))}
      />
      <Flow><Prose>{[ringkasan.left, ringkasan.right]}</Prose></Flow>
      <Quote backdrop={{ src: art.src, from: 0.1 }}>{ringkasan.quote}</Quote>

      <Sebaran t={t.sebaran} {...shared} />
      <Konsentrasi t={t.konsentrasi} {...shared} />
      <Sorotan t={t.sorotan} {...shared} />
      <Unggulan t={t.unggulan} {...shared} />

      <Closer
        lang={lang}
        label={closer.label}
        title={closer.title}
        recap={[
          { ...fondasi, lines: fondasi.text(num(PELAPOR), program, pct(rekap.cakupan), pct(rekap.realisasi)) },
          { ...jejaring, lines: jejaring.text(pct(rekap.kolaborasi), num(rekap.agenda), num(rekap.kepuasan, 2)) },
          { ...prestasi, lines: prestasi.text(num(PRESTASI), num(profil.length), program) },
        ]}
        backdrop={{ src: art.src, from: 0.1 }}
      />
    </>
  );
};

const bab5: ChapterModule = {
  langs: Object.keys(texts) as Lang[],
  Page: Bab5,
  art: { tall: art.src },
  description: (lang) => texts[lang]!.ringkasan.text,
  sections: (lang) => {
    const t = texts[lang]!;
    return [t.sebaran, t.konsentrasi, t.sorotan, t.unggulan].map(({ number, title }) => ({ number, title }));
  },
};
export default bab5;
