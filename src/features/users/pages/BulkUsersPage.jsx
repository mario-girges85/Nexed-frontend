import { useState } from "react";
import {
  ArrowDownTrayIcon,
  ArrowLeftIcon,
  ArrowUpTrayIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { Button, Card, Typography } from "@material-tailwind/react";
import { Link } from "react-router-dom";
import {
  downloadBulkUsersTemplate,
  uploadBulkUsers,
} from "../../auth/api/authApi.js";

function MetricCard({ label, value, icon: Icon, tone }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    red: "bg-rose-50 text-rose-700 ring-rose-100",
    slate: "bg-slate-50 text-slate-700 ring-slate-200",
  };

  return (
    <div className={`rounded-2xl p-4 ring-1 ${tones[tone]}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium opacity-80">{label}</span>
        <Icon className="h-5 w-5 opacity-70" />
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}

function BulkUsersPage() {
  const [file, setFile] = useState(null);
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setError("");
    setIsDownloading(true);
    try {
      const blob = await downloadBulkUsersTemplate();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "users_template.xlsx";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setError("Choose an Excel file to continue.");
      return;
    }

    setError("");
    setReport(null);
    setIsUploading(true);
    try {
      setReport(await uploadBulkUsers(file));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsUploading(false);
    }
  };

  const summary = report?.summary;
  const successRate = summary?.totalRows
    ? Math.round((summary.successfullyAdded / summary.totalRows) * 100)
    : 0;
  const hadFailures = (summary?.failedRows ?? 0) > 0;

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl">
        <Link to="/users" className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700">
          <ArrowLeftIcon className="h-4 w-4" /> Back to users
        </Link>
        <div className="mb-7 mt-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">User management</p>
          <Typography variant="h2" color="blue-gray" className="mt-2 text-3xl">Bulk upload</Typography>
          <Typography color="gray" className="mt-2 max-w-2xl font-normal">
            Import multiple users from the Excel template. The report will show which rows were accepted and which need attention.
          </Typography>
        </div>

        <Card className="overflow-hidden p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
                  <ArrowUpTrayIcon className="h-6 w-6" />
                </div>
                <div>
                  <Typography variant="h5" color="blue-gray">Upload an Excel workbook</Typography>
                  <p className="mt-1 text-sm leading-6 text-slate-600">Start with the official template so column names and required fields match the import format.</p>
                </div>
              </div>
              <Button variant="outlined" size="sm" onClick={handleDownload} disabled={isDownloading} className="mt-5 inline-flex items-center gap-2">
                <ArrowDownTrayIcon className="h-4 w-4" />
                {isDownloading ? "Preparing template…" : "Download Excel template"}
              </Button>
            </div>

            <form onSubmit={handleUpload} className="w-full lg:min-w-[360px]">
              <label htmlFor="bulk-users-file" className="mb-2 block text-sm font-medium text-slate-700">Excel file (.xlsx)</label>
              <input
                id="bulk-users-file"
                required
                type="file"
                accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onChange={(event) => { setFile(event.target.files?.[0] || null); setReport(null); setError(""); }}
                className="block w-full rounded-xl border border-slate-300 bg-white p-2 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:font-medium file:text-blue-700 hover:file:bg-blue-100"
              />
              {file && <p className="mt-2 truncate text-xs text-slate-500">Selected: {file.name}</p>}
              <Button type="submit" disabled={isUploading || !file} className="mt-4 inline-flex items-center gap-2">
                <ArrowUpTrayIcon className="h-4 w-4" />
                {isUploading ? "Uploading and processing…" : "Upload users"}
              </Button>
            </form>
          </div>
          {error && <div role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
        </Card>

        {report && summary && (
          <section aria-live="polite" className="mt-8 space-y-5">
            <div className={`overflow-hidden rounded-2xl border ${hadFailures ? "border-amber-200 bg-amber-50" : "border-emerald-200 bg-emerald-50"}`}>
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-start gap-3">
                  {hadFailures ? <ExclamationTriangleIcon className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" /> : <CheckCircleIcon className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />}
                  <div>
                    <h2 className={`text-lg font-semibold ${hadFailures ? "text-amber-950" : "text-emerald-950"}`}>
                      {hadFailures ? "Upload processed with some issues" : "All users imported successfully"}
                    </h2>
                    <p className={`mt-1 text-sm ${hadFailures ? "text-amber-800" : "text-emerald-800"}`}>
                      Processed {summary.totalRows} {summary.totalRows === 1 ? "row" : "rows"} across {summary.sheetsProcessed} {summary.sheetsProcessed === 1 ? "sheet" : "sheets"}.
                    </p>
                  </div>
                </div>
                <div className={`rounded-xl px-4 py-2 text-sm font-semibold ${hadFailures ? "bg-white/70 text-amber-800" : "bg-white/70 text-emerald-800"}`}>
                  {successRate}% successful
                </div>
              </div>
              <div className="h-2 bg-black/5" role="progressbar" aria-label="Successful import rate" aria-valuemin={0} aria-valuemax={100} aria-valuenow={successRate}>
                <div className={`h-full transition-all ${hadFailures ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${successRate}%` }} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard label="Sheets processed" value={summary.sheetsProcessed} icon={UsersIcon} tone="blue" />
              <MetricCard label="Rows checked" value={summary.totalRows} icon={UsersIcon} tone="slate" />
              <MetricCard label="Users added" value={summary.successfullyAdded} icon={CheckCircleIcon} tone="green" />
              <MetricCard label="Rows with issues" value={summary.failedRows} icon={ExclamationTriangleIcon} tone={summary.failedRows ? "red" : "green"} />
            </div>

            {report.problematicRows?.length > 0 && (
              <Card className="overflow-hidden">
                <div className="border-b border-rose-100 bg-rose-50 px-5 py-4 sm:px-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <Typography variant="h6" color="blue-gray">Rows to review</Typography>
                      <p className="mt-1 text-sm text-slate-600">Fix these entries in the workbook and upload it again.</p>
                    </div>
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">{report.problematicRows.length} {report.problematicRows.length === 1 ? "issue" : "issues"}</span>
                  </div>
                </div>
                <ul className="divide-y divide-slate-100">
                  {report.problematicRows.map((row, index) => (
                    <li key={`${row.sheet}-${row.row}-${index}`} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:px-6">
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{row.sheet}</span>
                        <span className="text-xs font-medium text-slate-500">Row {row.row}</span>
                      </div>
                      <p className="text-sm text-rose-800">{row.message}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {report.successfullyAddedUsers?.length > 0 && (
              <Card className="overflow-hidden">
                <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                  <Typography variant="h6" color="blue-gray">Successfully added</Typography>
                  <p className="mt-1 text-sm text-slate-600">Users created from this workbook.</p>
                </div>
                <div className="max-h-80 overflow-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="sticky top-0 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                      <tr><th className="px-5 py-3 sm:px-6">User</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Source row</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {report.successfullyAddedUsers.map((entry, index) => (
                        <tr key={`${entry.sheet}-${entry.row}-${entry.user?.id ?? index}`}>
                          <td className="px-5 py-3 sm:px-6"><span className="font-medium text-slate-900">{entry.user?.name || "Unnamed user"}</span><span className="block text-xs text-slate-500">{entry.user?.email || ""}</span></td>
                          <td className="px-5 py-3 capitalize text-slate-600">{entry.user?.role || "—"}</td>
                          <td className="px-5 py-3 text-slate-600">{entry.sheet}, row {entry.row}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            <div className="flex justify-end">
              <Button variant="outlined" onClick={() => { setReport(null); setFile(null); }}>Start another upload</Button>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default BulkUsersPage;
