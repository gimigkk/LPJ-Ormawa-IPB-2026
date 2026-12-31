"use client";

import type { ComponentProps, PointerEvent } from "react";
import { getMotion } from "@/lib/motion";

/** Menulis posisi kursor ke --px / --py (-0,5..0,5); karakter dan bayangannya bergeser berlawanan lewat CSS. */
function follow(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType === "touch" || getMotion() === "still") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
}
function rest(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.removeProperty("--px");
  e.currentTarget.style.removeProperty("--py");
}

export const Banner = (props: ComponentProps<"div">) => <div onPointerMove={follow} onPointerLeave={rest} {...props} />;
