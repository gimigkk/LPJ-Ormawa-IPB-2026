import type { ReactNode } from "react";
import { fonts } from "@/app/fonts";
import type { Lang } from "@/lib/i18n";
import { motionScript } from "@/lib/motion";
import { themeCss } from "@/theme/css";
import { AutoClose } from "@/ui/AutoClose";
import { Landing } from "@/ui/Landing";
import { Ready } from "@/ui/Ready";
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
      <Tooltip />
      <Landing />
      <AutoClose />
      <Ready />
    </body>
  </html>
);
