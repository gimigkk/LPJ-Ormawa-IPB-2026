"use client";

import { useEffect } from "react";

const ROOM = 28; // px, jarak aman di sekeliling tombol dan daftarnya

/**
 * Daftar yang dibuka lewat popover menutup sendiri begitu kursor keluar dari area tombol dan daftarnya.
 * Baru berlaku setelah kursornya sempat masuk, jadi yang membuka lewat keyboard atau sentuhan tidak terganggu.
 */
export function AutoClose() {
  useEffect(() => {
    let stop: AbortController | undefined;
    const onToggle = (e: Event) => {
      const list = e.target as HTMLElement;
      stop?.abort();
      if ((e as ToggleEvent).newState !== "open") return;
      const button = document.querySelector(`[popovertarget="${list.id}"]`);
      if (!button) return;
      stop = new AbortController();
      let entered = button.matches(":hover") && matchMedia("(hover: hover)").matches;
      document.addEventListener("pointermove", ({ clientX: x, clientY: y, pointerType }) => {
        if (pointerType !== "mouse") return;
        const [a, b] = [button.getBoundingClientRect(), list.getBoundingClientRect()];
        const inside = x > Math.min(a.left, b.left) - ROOM && x < Math.max(a.right, b.right) + ROOM && y > a.top - ROOM && y < b.bottom + ROOM;
        if (inside) entered = true;
        else if (entered) list.hidePopover();
      }, { signal: stop.signal });
    };
    document.addEventListener("toggle", onToggle, true); // toggle tidak menggelembung
    return () => {
      stop?.abort();
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);
  return null;
}
