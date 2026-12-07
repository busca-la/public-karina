// Booking preferences are optional: restricted storage must never crash the UI.
export function createSafeStorage(getStorage) {
  return {
    getItem(key) { try { return getStorage().getItem(key); } catch { return null; } },
    setItem(key, value) { try { getStorage().setItem(key, value); } catch {} },
    removeItem(key) { try { getStorage().removeItem(key); } catch {} },
  };
}
export const safeSessionStorage = createSafeStorage(() => globalThis.sessionStorage);
