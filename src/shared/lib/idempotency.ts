const IDEMPOTENCY_KEY = "withdraw-idempotency-key";

export const getIdempotencyKey = (): string => {
  if (typeof window === "undefined") return "";
  let key = sessionStorage.getItem(IDEMPOTENCY_KEY);
  if (!key) {
    key = `withdraw-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem(IDEMPOTENCY_KEY, key);
  }
  return key;
};

export const clearIdempotencyKey = (): void => {
  if (typeof window !== "undefined") sessionStorage.removeItem(IDEMPOTENCY_KEY);
};
