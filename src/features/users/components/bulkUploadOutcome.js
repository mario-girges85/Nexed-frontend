/** Decides how a finished upload should be presented. */
export function getUploadOutcome({ totalRows, failedRows }) {
  if (!totalRows) return "empty";
  return failedRows > 0 ? "partial" : "success";
}
