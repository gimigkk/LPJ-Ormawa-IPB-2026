"use client";

import Link, { useLinkStatus } from "next/link";
import type { ComponentProps } from "react";
import { preload } from "react-dom";
import type { ChapterModule } from "@/chapters/types";
import css from "./link.module.css";

/** Halamannya belum sampai (koneksinya lambat, atau `next dev`): tautannya berdenyut, supaya kliknya terasa diterima. */
const Pending = () => useLinkStatus().pending && <i data-pending hidden />;

/** Tautan ke bab lain. Ilustrasi pembukanya mulai diambil begitu kursor atau jari sampai, bukan setelah pindah. */
export function ChapterLink({ art, className, children, ...props }: ComponentProps<typeof Link> & { art?: ChapterModule["art"] }) {
  const ready = () => {
    if (art) preload(art.wide && matchMedia("(min-aspect-ratio: 5/4)").matches ? art.wide : art.tall, { as: "image" });
  };
  return <Link {...props} className={className ? `${css.link} ${className}` : css.link} onPointerEnter={ready} onFocus={ready}>{children}<Pending /></Link>;
}
