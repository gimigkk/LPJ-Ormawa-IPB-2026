"use client";

import { useEffect } from "react";
import { jump } from "@/ui/Reveal";

/** Gambar atau panel yang dituju "#panel-9", diberi jarak atas supaya mendarat di tengah layar. Yang lebih tinggi dari layar tetap di atas. */
function center(hash: string) {
  const target = document.getElementById(hash.slice(1));
  if (!target?.matches("figure, article")) return;
  const page = document.documentElement;
  const room = page.clientHeight - parseFloat(getComputedStyle(page).scrollPaddingTop) - target.offsetHeight;
  target.style.scrollMarginTop = `${Math.max(0, room / 2)}px`;
  return target;
}

/** Mengatur tempat mendarat tautan di dalam halaman. Lompatannya sendiri tetap dikerjakan browser. */
export function Landing() {
  useEffect(() => {
    let here: unknown; // catatan Next tentang halaman ini
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      here = history.state;
      center(link.hash);
      jump();
    };
    // tautan # dicatat browser tanpa keterangan Next. Kalau tidak diisi, tombol kembali dari bab lain cuma mengganti alamatnya, isinya tidak
    const onHash = () => {
      if (here && !history.state) history.replaceState(here, "");
      here = undefined;
    };
    addEventListener("click", onClick, true);
    addEventListener("hashchange", onHash);
    // dibuka langsung dari tautan ber-#; kalau dimuat ulang atau kembali, posisi terakhirnya dibiarkan
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (entry?.type === "navigate" && center(location.hash)) {
      const land = () => {
        center(location.hash)?.scrollIntoView({ behavior: "instant" });
        return scrollY;
      };
      const at = land();
      document.fonts.ready.then(() => { if (scrollY === at) land(); }); // hurufnya baru datang: isinya bisa bergeser, kecuali pembacanya sudah menggulir
    }
    return () => {
      removeEventListener("click", onClick, true);
      removeEventListener("hashchange", onHash);
    };
  }, []);
  return null;
}
