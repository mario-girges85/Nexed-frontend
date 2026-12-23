// The hosting platform rejects request bodies over 4.5 MB.
const MAX_MEGABYTES = 4;

/** Explains why a file cannot be uploaded, or returns an empty string. */
export function getWorkbookProblem({
  name,
  size,
}: Pick<File, "name" | "size">) {
  if (!name.toLowerCase().endsWith(".xlsx")) {
    return `${name} is not an Excel workbook. Choose an .xlsx file.`;
  }
  if (size === 0) return `${name} is empty.`;
  if (size > MAX_MEGABYTES * 1024 * 1024) {
    return `${name} is too large. Choose a file under ${MAX_MEGABYTES} MB.`;
  }
  return "";
}
