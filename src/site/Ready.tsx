"use client";

import { useEffect } from "react";

/** Memberi tahu skrip di <head> (lib/motion) bahwa React sudah jalan. */
export function Ready() {
  useEffect(() => { document.documentElement.dataset.ready = ""; }, []);
  return null;
}
