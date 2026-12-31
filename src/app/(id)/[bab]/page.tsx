import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bySlug, chapters } from "@/chapters";
import { ChapterView } from "@/views/ChapterView";

type Props = { params: Promise<{ bab: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => chapters.filter((c) => c.module).map((c) => ({ bab: c.slug.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const chapter = bySlug("id", (await params).bab);
  return { title: chapter?.title.id, description: chapter?.module?.description("id") };
}

export default async function Page({ params }: Props) {
  const chapter = bySlug("id", (await params).bab);
  if (!chapter) notFound();
  return <ChapterView lang="id" chapter={chapter} />;
}
