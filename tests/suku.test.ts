import { expect, test } from "vitest";
import bab5 from "@/chapters/bab5/text.id";
import { hyphenated, softHyphens } from "@/lib/suku";

const show = (text: string) => softHyphens(text).replaceAll("\u00ad", "-");

test("kata panjang dipenggal per suku kata; ng, ny, sy, dan kh tidak pernah terbelah", () => {
  expect(["mempertimbangkan", "pengembangan", "menunjukkan", "kepengurusan", "administrasi", "antarklaster", "antarorganisasi", "masyarakat", "Kemahasiswaan"].map(show))
    .toEqual(["memper-tim-bangkan", "pengem-ba-ngan", "menun-jukkan", "kepe-ngu-rusan", "admi-nis-trasi", "antar-klaster", "antar-orga-ni-sasi", "masya-rakat", "Kema-ha-sis-waan"]);
});

test("imbuhan pendek, kata pendek, singkatan, dan alamat tautan dibiarkan", () => {
  for (const text of ["kegiatan", "program kerja", "HIMAPROTER", "[Gambar 3](/lanskap#gambar-3)"]) expect(show(text)).toBe(text);
  expect(show("kebutuhan")).toBe("kebu-tuhan");
});

test("cuma paragraf yang diberi tanda penggal", () => {
  const t = hyphenated(bab5);
  expect(t.sebaran.intro).toContain("\u00ad");
  expect(t.unggulan.profil.kompetensi.text).toContain("\u00ad");
  expect(JSON.stringify([t.title, t.sebaran.headline, t.sebaran.heading1, t.sebaran.panel47, t.unggulan.names, t.unggulan.profil.kompetensi.sdg])).not.toContain("\u00ad");
  expect(JSON.stringify(t).replaceAll("\u00ad", "")).toBe(JSON.stringify(bab5));
});
