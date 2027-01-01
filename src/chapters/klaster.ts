import type { Lang } from "@/lib/i18n";

/** Keenam klaster Ormawa. Kuncinya dipakai data dan warna (`theme/tones`), namanya ikut bahasa. Dipakai semua bab. */
export type Klaster = "Pusat" | "Wilayah" | "UKM" | "Komunitas" | "OMDA" | "IOMS";

export const klasterNames: Record<Lang, Record<Klaster, string>> = {
  id: { Pusat: "Pusat", Wilayah: "Wilayah", UKM: "UKM", Komunitas: "Komunitas", OMDA: "OMDA", IOMS: "IOMS" },
  en: { Pusat: "Central", Wilayah: "Faculty-based", UKM: "UKM", Komunitas: "Community", OMDA: "OMDA", IOMS: "IOMS" },
};
