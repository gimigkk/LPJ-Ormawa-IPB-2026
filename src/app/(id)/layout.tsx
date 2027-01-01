import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Document } from "@/views/Document";
import { siteMetadata } from "@/views/pages";

export const metadata: Metadata = siteMetadata("id");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="id">{children}</Document>;
}
