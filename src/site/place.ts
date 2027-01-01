/*
 * Ganti bahasa itu pindah halaman, tapi pembacanya harus tetap di paragraf yang sama. Susunan elemen tiap bahasa sama,
 * jadi cukup diingat elemen keberapa yang sedang dibaca dan di mana letaknya di layar.
 */
const KEY = "tempat-baca";
const PARTS = "main :is(h1, h2, h3, p, figure, article)";
const EYE = 0.35; // bagian layar yang biasanya sedang dibaca

/** Dipanggil tepat sebelum pindah bahasa. */
export function remember() {
  let [index, top, gap] = [0, 0, Infinity];
  document.querySelectorAll(PARTS).forEach((el, i) => {
    const box = el.getBoundingClientRect();
    const far = Math.abs(box.top - innerHeight * EYE);
    if (box.height && far < gap) [index, top, gap] = [i, box.top, far];
  });
  try {
    if (scrollY > 0) sessionStorage.setItem(KEY, JSON.stringify([index, top]));
  } catch {} // penyimpanannya diblokir: halamannya mulai dari atas, seperti biasa
}

/** Dijalankan di ujung <body> sebelum halaman pertama kali digambar, jadi pembukanya tidak sempat berkedip. Diulang setelah hurufnya datang. */
export const recallScript = `(()=>{try{let s=sessionStorage.getItem("${KEY}");if(!s)return;sessionStorage.removeItem("${KEY}");
let [i,top]=JSON.parse(s),el=document.querySelectorAll("${PARTS}")[i];if(!el)return;
let go=()=>{scrollBy({top:el.getBoundingClientRect().top-top,behavior:"instant"});return scrollY},at=go();
document.fonts.ready.then(()=>{if(scrollY===at)go()})}catch{}})()`;
