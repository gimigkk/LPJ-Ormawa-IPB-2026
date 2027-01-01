import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { chapters, published } from "@/chapters";
import { dict, type Lang } from "@/lib/i18n";
import { ChapterView } from "./ChapterView";

/* Isi berkas-berkas di app/(id) dan app/(en): rutenya kembar, yang beda cuma bahasanya. */

export const siteMetadata = (lang: Lang): Metadata => ({
  title: { default: dict(lang).siteTitle, template: `%s | ${dict(lang).siteName}` },
  robots: { index: false }, // masih draft: hapus baris ini saat rilis
});

export type ChapterProps = { params: Promise<{ bab: string }> };

export function chapterPage(lang: Lang) {
  const list = chapters.filter((c) => published(c, lang));
  const find = async ({ params }: ChapterProps) => {
    const { bab } = await params;
    return list.find((c) => c.slug[lang] === bab);
  };
  return {
    params: () => list.map((c) => ({ bab: c.slug[lang] })),
    metadata: async (props: ChapterProps): Promise<Metadata> => {
      const chapter = await find(props);
      return { title: chapter?.title[lang], description: chapter?.module?.description(lang) };
    },
    Page: async (props: ChapterProps) => {
      const chapter = await find(props);
      if (!chapter) notFound();
      return <ChapterView lang={lang} chapter={chapter} />;
    },
  };
}
