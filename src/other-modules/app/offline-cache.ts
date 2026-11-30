// Offline cache for Other Modules only: registers Angular's service worker with scope
// '/other-modules/', so those pages (phrase cards, kana, etc.) open with no signal while the rest
// of the site is never served from cache. Runs when an /other-modules route first activates.
import { isDevMode } from '@angular/core';

export const OFFLINE_SCOPE = '/other-modules/';

export function registerOfflineCache(
  sw: Pick<ServiceWorkerContainer, 'register'> | undefined = globalThis.navigator?.serviceWorker,
  dev = isDevMode(),
): void {
  // ng serve doesn't emit ngsw-worker.js, and old browsers have no service workers.
  if (dev || !sw) return;
  sw.register('/ngsw-worker.js', { scope: OFFLINE_SCOPE }).catch(() => {});
}
