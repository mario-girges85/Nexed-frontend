/** Returns the fields of `next` whose value differs from `original`. */
export function getChanges<T extends object>(original: T, next: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(next).filter(
      ([key, value]) =>
        JSON.stringify(value) !== JSON.stringify(original[key as keyof T]),
    ),
  ) as Partial<T>;
}
