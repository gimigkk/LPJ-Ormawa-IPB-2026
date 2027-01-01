import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Document } from "@/views/Document";
import { siteMetadata } from "@/views/pages";

export const metadata: Metadata = siteMetadata("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
