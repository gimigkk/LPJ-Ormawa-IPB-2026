import { chapters } from "@/chapters";
import { ChapterView } from "@/views/ChapterView";

/** Sama dengan app/(id)/page.tsx: sementara Bab 1, nanti beranda. */
export default function Page() {
  return <ChapterView lang="en" chapter={chapters[0]} />;
}
