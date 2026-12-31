/**
 * Gerak seluruh situs, ditandai di <html data-motion="flow|still"> dan ikut setelan "kurangi gerak" di perangkat.
 * flow = animasi masuk dan gelombang jalan, still = semuanya langsung utuh dan diam.
 * Tanpa JavaScript atributnya tidak ada, dan semua isi tetap tampil.
 */
export type Motion = "flow" | "still";
const QUERY = "(prefers-reduced-motion: reduce)";

/** Dijalankan di <head> sebelum halaman digambar. Kalau skrip utama gagal dimuat, semua isi ditampilkan dan scrollbar aslinya kembali. */
export const motionScript = `(()=>{let d=document.documentElement.dataset,q=matchMedia("${QUERY}"),set=()=>{d.motion=q.matches?"still":"flow"};
set();q.addEventListener("change",set);
setTimeout(()=>{"ready"in d||(d.motion="still",d.plain="")},8000)})()`;

export const getMotion = (): Motion => (document.documentElement.dataset.motion === "flow" ? "flow" : "still");

/** Dipanggil setelah setelan perangkatnya berubah. Mengembalikan cara berhentinya. */
export const onMotion = (run: () => void) => {
  const setting = matchMedia(QUERY);
  setting.addEventListener("change", run);
  return () => setting.removeEventListener("change", run);
};
