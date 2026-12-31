import { DM_Sans, Fraunces, Playfair_Display } from "next/font/google";

/* opsz = bentuk hurufnya menyesuaikan ukuran: angka besar jadi lebih tajam */
const sans = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-sans" });
/** Pengganti sementara Beautique Display. Kalau berkasnya sudah ada: taruh di src/assets/font/, pakai next/font/local di sini. */
const display = Playfair_Display({ subsets: ["latin"], weight: ["600"], style: ["normal", "italic"], variable: "--font-display" });
const figure = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--font-figure" });

export const fonts = `${sans.variable} ${display.variable} ${figure.variable}`;
