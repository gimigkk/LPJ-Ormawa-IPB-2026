import type { ReactNode } from "react";
import { fonts } from "@/app/fonts";
import type { Lang } from "@/lib/i18n";
import { motionScript } from "@/lib/motion";
import { AutoClose } from "@/site/AutoClose";
import { Landing } from "@/site/Landing";
import { recallScript } from "@/site/place";
import { Ready } from "@/site/Ready";
import { Scrollbar } from "@/site/Scrollbar";
import { SmoothScroll } from "@/site/SmoothScroll";
import { themeCss } from "@/theme/css";
import { Tooltip } from "@/ui/Tooltip";
import "@/app/globals.css";

/** Kerangka <html> bersama untuk layout akar tiap bahasa. data-motion ditulis skripnya sebelum React jalan, jadi hidrasinya dibungkam. */
export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={fonts} suppressHydrationWarning>
    {/* eslint-disable-next-line @next/next/no-head-element -- ini layout akar App Router */}
    <head>
      <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
      <script dangerouslySetInnerHTML={{ __html: motionScript }} />
    </head>
    <body>
      {children}
      <script dangerouslySetInnerHTML={{ __html: recallScript }} />
      <Tooltip />
      <Landing />
      <AutoClose />
      <Scrollbar />
      <SmoothScroll />
      <Ready />
    </body>
  </html>
);
