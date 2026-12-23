/** Copies the URL's parameters with some replaced; empty ones are removed. */
export function withParams(
  current: URLSearchParams,
  updates: Record<string, string | number | null>,
) {
  const next = new URLSearchParams(current);
  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === "") next.delete(key);
    else next.set(key, String(value));
  }
  return next;
}
