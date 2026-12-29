export async function apiFetch<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    ...opts,
    headers: { "Content-Type": "application/json", ...opts.headers },
    credentials: "include", // Sends session cookie
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "NETWORK_ERROR" }));
    throw new Error(err.error || "API_ERROR");
  }
  return res.json();
}

export const formatFCFA = (amount: number | string) => {
  const num = typeof amount === "string" ? parseInt(amount, 10) : amount;
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "XOF", maximumFractionDigits: 0 }).format(num || 0);
};