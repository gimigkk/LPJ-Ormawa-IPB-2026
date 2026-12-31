/**
 * Setelan gerak seluruh situs, disimpan di <html data-motion="flow|still">.
 * flow = animasi masuk dan gelombang jalan, still = semuanya langsung utuh dan diam.
 * Tanpa JavaScript atributnya tidak ada, dan semua isi tetap tampil.
 */
export type Motion = "flow" | "still";
const KEY = "motion";
const listeners = new Set<() => void>();

/** Dijalankan di <head> sebelum halaman digambar. Kalau skrip utama gagal dimuat, semua isi ditampilkan. */
export const motionScript = `(()=>{let d=document.documentElement.dataset,m;try{m=localStorage.getItem("${KEY}")}catch{}
d.motion=m==="flow"||m==="still"?m:matchMedia("(prefers-reduced-motion: reduce)").matches?"still":"flow";
setTimeout(()=>{"ready"in d||(d.motion="still")},8000)})()`;

export const getMotion = (): Motion => (document.documentElement.dataset.motion === "flow" ? "flow" : "still");

export function setMotion(motion: Motion) {
  document.documentElement.dataset.motion = motion;
  try {
    localStorage.setItem(KEY, motion);
  } catch {} // mode privat: pilihannya cukup berlaku di halaman ini
  listeners.forEach((run) => run());
}

export function onMotion(run: () => void) {
  listeners.add(run);
  return () => void listeners.delete(run);
}
