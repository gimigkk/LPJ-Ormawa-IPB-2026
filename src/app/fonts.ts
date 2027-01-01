import { DM_Sans, Fraunces } from "next/font/google";
import localFont from "next/font/local";

/* opsz = bentuk hurufnya menyesuaikan ukuran: angka besar jadi lebih tajam */
const sans = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-sans" });
const figure = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-figure" });
/** Beautique Display 1.2 dari beautique.vn/showcase/BeautiqueDisplay. Lisensinya melarang berkas yang diubah disebar lagi, jadi pakai aslinya: jangan dipangkas atau dikonversi. */
const beautiqueDisplay = localFont({
  src: [
    { path: "../assets/font/BeautiqueDisplay-Bold.otf", weight: "700", style: "normal" },
    { path: "../assets/font/BeautiqueDisplay-BoldItalic.otf", weight: "700", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
  variable: "--font-display",
});

export const fonts = `${sans.variable} ${beautiqueDisplay.variable} ${figure.variable}`;
