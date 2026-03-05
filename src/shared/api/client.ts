const BASE = "";

export type ApiError = { status: number; message: string };

async function fetchWithRetry<T>(
  url: string,
  options: RequestInit,
  retries = 2
): Promise<{ data?: T; error?: ApiError }> {
  let lastError: ApiError | undefined;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(`${BASE}${url}`, options);
      const text = await res.text();
      const data = text ? (JSON.parse(text) as T) : undefined;
      if (!res.ok) {
        lastError = {
          status: res.status,
          message: (data as { message?: string })?.message ?? res.statusText,
        };
        if (res.status === 409) break;
        if (attempt < retries) continue;
        return { error: lastError };
      }
      return { data };
    } catch (e) {
      const message = e instanceof Error ? e.message : "Network error";
      lastError = { status: 0, message };
      if (attempt < retries) continue;
      return { error: lastError };
    }
  }
  return { error: lastError };
}

export { fetchWithRetry };
