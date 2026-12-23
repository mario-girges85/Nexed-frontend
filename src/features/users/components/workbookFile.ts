import { t } from "../../../shared/i18n/i18n.ts";
const EXTENSION = ".xlsx";
export const TEMPLATE_FILE_NAME = `users_template${EXTENSION}`;
/** For the `accept` attribute of a file input. */
export const ACCEPTED_FILES = `${EXTENSION},application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;

// The hosting platform rejects request bodies over 4.5 MB.
const MAX_MEGABYTES = 4;

/** Explains why a file cannot be uploaded, or returns an empty string. */
export function getWorkbookProblem({
  name,
  size,
}: Pick<File, "name" | "size">) {
  if (!name.toLowerCase().endsWith(EXTENSION)) {
    return t("{name} is not an Excel workbook. Choose an .xlsx file.", {
      name,
    });
  }
  if (size === 0) return t("{name} is empty.", { name });
  if (size > MAX_MEGABYTES * 1024 * 1024) {
    return t("{name} is too large. Choose a file under {limit} MB.", {
      name,
      limit: MAX_MEGABYTES,
    });
  }
  return "";
}
