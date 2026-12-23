/** Decides how a finished upload should be presented. */
export function getUploadOutcome({
  totalRows,
  failedRows,
}: {
  totalRows: number;
  failedRows: number;
}) {
  if (!totalRows) return "empty";
  return failedRows > 0 ? "partial" : "success";
}
