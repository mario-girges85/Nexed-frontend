/** Case-insensitive check that any of the values contains the search text. */
export function matchesSearch(values: unknown[], search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  return values.some(
    (value) => value != null && String(value).toLowerCase().includes(query),
  );
}
