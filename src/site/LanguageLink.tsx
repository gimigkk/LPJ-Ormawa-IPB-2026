"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { remember } from "./place";

/** Tautan ke halaman yang sama di bahasa lain. Posisi bacanya ikut, kecuali kalau dibuka di tab baru. */
export const LanguageLink = (props: ComponentProps<typeof Link>) => (
  <Link {...props} onClick={(e) => { if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) remember(); }} />
);
