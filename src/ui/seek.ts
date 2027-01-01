/**
 * Mark yang terlalu kecil untuk kena kursor: wadahnya diberi `data-seek`, dan dia sendiri yang menentukan
 * mark terdekat dari titik itu. Dipakai <Tooltip />.
 */
type Seeker = (x: number, y: number) => HTMLElement | null;
const seekers = new WeakMap<Element, Seeker>();

export const seekable = (host: Element, find: Seeker) => { seekers.set(host, find); };
export const seek = (target: EventTarget | null, x: number, y: number) => {
  const host = target instanceof Element && target.closest("[data-seek]");
  return host ? seekers.get(host)?.(x, y) ?? null : undefined;
};
