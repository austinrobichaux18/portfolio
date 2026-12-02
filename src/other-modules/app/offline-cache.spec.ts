import { OFFLINE_SCOPE, registerOfflineCache } from './offline-cache';

describe('registerOfflineCache', () => {
  it('registers the Angular worker scoped to /modules/ only', () => {
    const register = vi.fn().mockResolvedValue({});
    registerOfflineCache({ register }, false);
    expect(register).toHaveBeenCalledWith('/ngsw-worker.js', { scope: '/modules/' });
    expect(OFFLINE_SCOPE).toBe('/modules/');
  });

  it('does nothing in dev mode or without service worker support', () => {
    const register = vi.fn().mockResolvedValue({});
    registerOfflineCache({ register }, true);
    registerOfflineCache(undefined, false);
    expect(register).not.toHaveBeenCalled();
  });
});
