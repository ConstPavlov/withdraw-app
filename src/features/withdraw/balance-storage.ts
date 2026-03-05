const STORAGE_KEY = "withdraw-user-balance";

export const getBalanceFromStorage = (): number | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const num = Number(raw);
    return Number.isFinite(num) && num >= 0 ? num : null;
  } catch {
    return null;
  }
};

export const setBalanceInStorage = (value: number): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
  }
};
