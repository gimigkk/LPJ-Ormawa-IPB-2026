import type { Metadata } from "next";
import type { ReactNode } from "react";
import { dict } from "@/lib/i18n";
import { Document } from "@/views/Document";

const t = dict("id");

export const metadata: Metadata = {
  title: { default: t.siteTitle, template: `%s | ${t.siteName}` },
  robots: { index: false }, // masih draft: hapus baris ini saat rilis
};

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="id">{children}</Document>;
}
