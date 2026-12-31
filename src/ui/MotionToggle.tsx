"use client";

import { useSyncExternalStore } from "react";
import { getMotion, onMotion, setMotion } from "@/lib/motion";
import css from "./motion-toggle.module.css";

/** Tombol jeda untuk semua gerak (WCAG 2.2.2). Pilihannya diingat di perangkat itu. */
export function MotionToggle({ on, off }: { on: string; off: string }) {
  const motion = useSyncExternalStore(onMotion, getMotion, () => "flow" as const);
  const flows = motion === "flow";
  const label = flows ? on : off;
  return (
    <button type="button" className={css.button} aria-label={label} title={label} onClick={() => setMotion(flows ? "still" : "flow")}>
      <svg viewBox="0 0 8 8" width="16" height="16" aria-hidden>
        <path d={flows ? "M1 1h2v6h-2zM5 1h2v6h-2z" : "M1 0h1v1h2v1h2v1h1v2h-1v1h-2v1h-2v1h-1z"} />
      </svg>
    </button>
  );
}
