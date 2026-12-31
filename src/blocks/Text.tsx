import type { ReactNode } from "react";
import { Backdrop, type BackdropProps } from "@/dither/Backdrop";
import { Reveal } from "@/ui/Reveal";
import { rich } from "@/ui/rich";
import { Words } from "@/ui/Words";
import css from "./text.module.css";

/**
 * Teks yang mengalir ke dua kolom sampai tingginya seimbang, seperti di majalah; di HP jadi satu.
 * Taruh panelnya paling akhir: teks di atasnya bebas terbagi, jadi tidak ada ruang kosong di lebar berapa pun.
 */
export const Flow = ({ children }: { children: ReactNode }) => <div className={css.flow}>{children}</div>;

/** Dua kartu berdampingan yang isinya memang kurang lebih sama tinggi. Selain itu pakai Flow. */
export const Pair = ({ children }: { children: ReactNode }) => <div className={css.pair}>{children}</div>;

/** Paragraf naskah: **tebal** dan rujukan otomatis, lihat ui/rich. */
export const Prose = ({ children }: { children: string | string[] }) => (
  <div className={css.prose}>
    {[children].flat().map((text) => <p key={text}>{rich(text)}</p>)}
  </div>
);

/** Judul di dalam subbab: jauh dari bagian sebelumnya, dekat ke isinya. */
export const Subheading = ({ children }: { children: string }) => <h3 className={css.subheading}>{children}</h3>;

/** Pertanyaan pembuka bab, muncul kata demi kata. */
export const Quote = ({ backdrop, children }: { backdrop?: BackdropProps; children: string }) => (
  <Reveal as="blockquote" className={css.quote}>{backdrop && <Backdrop {...backdrop} clear />}<p><Words>{`“${children}”`}</Words></p></Reveal>
);
