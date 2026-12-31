/** Kerjakan nanti, satu per satu, selagi browsernya santai: di sela-sela frame, bukan di tengah gulir. */
const jobs: (() => void)[] = [];
const ENOUGH = 3; // ms sisa waktu yang masih layak dipakai

const later = (run: (left: () => number) => void) =>
  "requestIdleCallback" in window ? requestIdleCallback((d) => run(() => d.timeRemaining())) : setTimeout(run, 16, () => 0);

function work(left: () => number) {
  do jobs.shift()?.(); while (jobs.length && left() > ENOUGH);
  if (jobs.length) later(work);
}

export function calm(job: () => void) {
  if (jobs.push(job) === 1) later(work);
}

/** `await breathe()` di antara dua pekerjaan berat, supaya halamannya sempat bergerak. */
export const breathe = () => new Promise<void>(calm);
