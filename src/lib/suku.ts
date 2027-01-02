/**
 * Pemenggalan kata Indonesia untuk paragraf rata kanan kiri. Browser tidak punya kamusnya, jadi tanpa ini kata panjang di kolom
 * sempit meninggalkan jarak antarkata yang lebar. Yang disisipkan cuma tanda penggal tersembunyi (U+00AD): baru tampil sebagai
 * "-" kalau barisnya memang berakhir di situ.
 */
const HIDDEN = "\u00ad";
const KEEP = 4; // huruf yang minimal tersisa di tiap sisi; imbuhan pendek (-an, ber-) jadi tidak pernah terpenggal di tempat yang salah
const SOUND = /ng|ny|sy|kh|[a-z]/g; // ng, ny, sy, dan kh satu bunyi
const vowel = (s: string) => /^[aeiou]$/.test(s);

/** Di antara dua vokal: satu konsonan ikut ke belakang (pe-na-ma-an), dua atau lebih dipisah setelah yang pertama (ban-ding, in-stru). */
function split(word: string) {
  const sounds = word.toLowerCase().match(SOUND)!;
  const cuts: number[] = [];
  let at = 0;
  let last = -1; // vokal sebelumnya
  sounds.forEach((s, i) => {
    if (vowel(s)) {
      const between = i - last - 1;
      if (last >= 0 && between) cuts.push(at - sounds.slice(between > 1 ? last + 2 : last + 1, i).join("").length);
      last = i;
    }
    at += s.length;
  });
  return cuts.filter((c) => c >= KEEP && word.length - c >= KEEP).reduceRight((w, c) => w.slice(0, c) + HIDDEN + w.slice(c), word);
}

/** "antar" selalu utuh: antar-organisasi, bukan anta-rorganisasi. */
const BETWEEN = /^([Aa]ntar)([a-z]{5,})$/;

export const softHyphens = (text: string) =>
  text.replace(/\b[A-Z]?[a-z]{8,}\b/g, (word) => {
    const [, antar, rest] = BETWEEN.exec(word) ?? [];
    return antar ? antar + HIDDEN + split(rest) : split(word);
  });

/** Letak paragraf di naskah: isi subbab, ringkasan, dan cerita di profil program. */
const PARAGRAPH = /(^|\.)(intro|left|right|body\d?|closing)(\.|$)|\.profil\.\w+\.text$/;

/** Naskah satu bab, dengan tanda penggal di paragrafnya saja. Judul, label, dan catatan grafik tidak disentuh. */
export function hyphenated<T>(node: T, at = ""): T {
  if (typeof node === "string") return (PARAGRAPH.test(at) ? softHyphens(node) : node) as T;
  if (typeof node !== "object" || !node) return node;
  if (Array.isArray(node)) return node.map((v, i) => hyphenated(v, `${at}.${i}`)) as T;
  return Object.fromEntries(Object.entries(node).map(([key, v]) => [key, hyphenated(v, at ? `${at}.${key}` : key)])) as T;
}
