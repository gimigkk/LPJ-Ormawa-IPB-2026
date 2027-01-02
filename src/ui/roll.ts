import { getMotion } from "@/lib/motion";
import css from "./num.module.css";

const isWords = (text: string) => !/\d/.test(text) || /[a-z]/i.test(text); // "LPJ 2027" bukan jumlah

const span = (className: string, text = "") => Object.assign(document.createElement("span"), { className, textContent: text });

/** Satu gulungan per huruf: angka ke-n berputar n kali sebelum berhenti; huruf cukup naik dari dua baris di bawah. */
function drum(text: string) {
  const words = isWords(text);
  const box = span(css.drum);
  box.ariaHidden = "true";
  box.toggleAttribute("data-words", words);
  let turn = 0;
  for (const char of text) {
    if (words ? char === " " : !/\d/.test(char)) {
      box.append(span("", char));
      continue;
    }
    const last = words ? 2 : turn * 10 + Number(char);
    const reel = span(css.reel, words ? `\n\n${char}` : Array.from({ length: last + 1 }, (_, i) => i % 10).join("\n"));
    reel.style.setProperty("--i", `${turn++}`);
    reel.style.setProperty("--from", `${(last * 100) / (last + 1)}%`);
    const digit = span(css.digit);
    digit.append(span(css.size, char), reel);
    box.append(digit);
  }
  return box;
}

/**
 * Gulirkan semua angka milik satu kartu. Gulungannya cuma ada selama bergerak: seluruh halaman punya ratusan angka,
 * dan kalau semuanya disimpan sebagai gulungan, sepertiga isi halamannya tinggal untuk itu.
 */
export function roll(card: Element) {
  if (getMotion() === "still") return;
  const nums = [...card.querySelectorAll<HTMLElement>("[data-num]")].filter((n) => !("rolling" in n.dataset) && n.closest("[data-reveal]") === card);
  const drums = nums.map((n) => {
    n.dataset.rolling = "";
    return n.appendChild(drum(n.textContent!));
  });
  const moves = drums.flatMap((d) => d.getAnimations({ subtree: true }).map((a) => a.finished));
  void Promise.allSettled(moves).then(() => {
    drums.forEach((d) => d.remove());
    nums.forEach((n) => { delete n.dataset.rolling; });
  });
}
