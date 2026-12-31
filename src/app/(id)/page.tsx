import { chapters } from "@/chapters";
import { ChapterView } from "@/views/ChapterView";

/** Beranda dikerjakan paling akhir, setelah semua bab jadi. Sementara ini alamat utama menampilkan Bab 1. */
export default function Page() {
  return <ChapterView lang="id" chapter={chapters[0]} />;
}
