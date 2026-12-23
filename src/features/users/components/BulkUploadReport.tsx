import { ROLE_LABELS } from "../../auth/permissions.ts";
import { getLabel } from "../../../shared/lib/labels.ts";
import { formatCount, t } from "../../../shared/i18n/i18n.ts";
import type { IconType } from "../../../shared/ui/types.ts";
import type { BulkUploadReport as Report } from "../api/usersApi.ts";
import {
  CheckCircleIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import Card from "../../../shared/ui/Card.tsx";
import Heading from "../../../shared/ui/Heading.tsx";
import { getUploadOutcome } from "./bulkUploadOutcome.ts";

const WARNING_STYLE = {
  icon: ExclamationTriangleIcon,
  container: "border-amber-200 bg-amber-50 text-amber-900",
  iconColor: "text-amber-600",
  bar: "bg-amber-500",
};

const OUTCOMES = {
  success: {
    title: t("All users imported successfully"),
    icon: CheckCircleIcon,
    container: "border-emerald-200 bg-emerald-50 text-emerald-900",
    iconColor: "text-emerald-700",
    bar: "bg-emerald-500",
  },
  partial: { title: t("Upload processed with some issues"), ...WARNING_STYLE },
  empty: { title: t("The workbook contained no users"), ...WARNING_STYLE },
};

const METRIC_TONES = {
  blue: "bg-blue-50 text-blue-800 ring-blue-100",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  red: "bg-rose-50 text-rose-700 ring-rose-100",
  slate: "bg-slate-50 text-slate-700 ring-slate-200",
};

interface MetricCardProps {
  label: string;
  value: number;
  icon: IconType;
  tone: keyof typeof METRIC_TONES;
}

function MetricCard({ label, value, icon: Icon, tone }: MetricCardProps) {
  return (
    <div className={`rounded-2xl p-4 ring-1 ${METRIC_TONES[tone]}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium opacity-80">{label}</span>
        <Icon className="h-5 w-5 opacity-70" />
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}

interface OutcomeBannerProps {
  summary: Report["summary"];
}

function OutcomeBanner({ summary }: OutcomeBannerProps) {
  const outcome = OUTCOMES[getUploadOutcome(summary)];
  const successRate = summary.totalRows
    ? Math.round((summary.successfullyAdded / summary.totalRows) * 100)
    : 0;

  return (
    <div className={`overflow-hidden rounded-2xl border ${outcome.container}`}>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <outcome.icon
            className={`mt-0.5 h-6 w-6 shrink-0 ${outcome.iconColor}`}
          />
          <div>
            <h2 className="text-lg font-semibold">{outcome.title}</h2>
            <p className="mt-1 text-sm">
              {t("Processed {rows} across {sheets}.", {
                rows: formatCount(summary.totalRows, "row"),
                sheets: formatCount(summary.sheetsProcessed, "sheet"),
              })}
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-white/70 px-4 py-2 text-sm font-semibold">
          {t("{rate}% successful", { rate: successRate })}
        </div>
      </div>
      <div
        className="h-2 bg-black/5"
        role="progressbar"
        aria-label={t("Successful import rate")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={successRate}
      >
        <div
          className={`h-full transition-all ${outcome.bar}`}
          style={{ width: `${successRate}%` }}
        />
      </div>
    </div>
  );
}

interface ProblemRowsProps {
  rows: NonNullable<Report["problematicRows"]>;
}

function ProblemRows({ rows }: ProblemRowsProps) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-rose-100 bg-rose-50 px-5 py-4 sm:px-6">
        <div>
          <Heading as="h3" size="sm">
            {t("Rows to review")}
          </Heading>
          <p className="mt-1 text-sm text-slate-600">
            {t("Fix these entries in the workbook and upload it again.")}
          </p>
        </div>
        <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
          {formatCount(rows.length, "issue")}
        </span>
      </div>
      <ul className="divide-y divide-slate-100">
        {rows.map((row, index) => (
          <li
            key={`${row.sheet}-${row.row}-${index}`}
            className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:px-6"
          >
            <div className="flex shrink-0 items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                {row.sheet}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {t("Row {row}", { row: row.row })}
              </span>
            </div>
            <p className="text-sm text-rose-800">{row.message}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

interface AddedUsersProps {
  entries: NonNullable<Report["successfullyAddedUsers"]>;
}

function AddedUsers({ entries }: AddedUsersProps) {
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <Heading as="h3" size="sm">
          {t("Successfully added")}
        </Heading>
        <p className="mt-1 text-sm text-slate-600">
          {t("Users created from this workbook.")}
        </p>
      </div>
      <div className="max-h-80 overflow-auto">
        <table className="w-full min-w-[560px] text-start text-sm">
          <thead className="sticky top-0 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3 sm:px-6">{t("User")}</th>
              <th className="px-5 py-3">{t("Role")}</th>
              <th className="px-5 py-3">{t("Source row")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {entries.map(({ sheet, row, user }, index) => (
              <tr key={`${sheet}-${row}-${user?.id ?? index}`}>
                <td className="px-5 py-3 sm:px-6">
                  <span className="font-medium text-slate-900">
                    {user?.name || t("Unnamed user")}
                  </span>
                  <span className="block text-xs text-slate-500">
                    {user?.email}
                  </span>
                </td>
                <td className="px-5 py-3 capitalize text-slate-600">
                  {user?.role ? getLabel(ROLE_LABELS, user.role) : "—"}
                </td>
                <td className="px-5 py-3 text-slate-600">
                  {t("{sheet}, row {row}", { sheet, row })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

interface BulkUploadReportProps {
  report: Report;
}

function BulkUploadReport({ report }: BulkUploadReportProps) {
  const { summary, problematicRows = [], successfullyAddedUsers = [] } = report;
  return (
    <section aria-live="polite" className="mt-8 space-y-5">
      <OutcomeBanner summary={summary} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label={t("Sheets processed")}
          value={summary.sheetsProcessed}
          icon={DocumentTextIcon}
          tone="blue"
        />
        <MetricCard
          label={t("Rows checked")}
          value={summary.totalRows}
          icon={UsersIcon}
          tone="slate"
        />
        <MetricCard
          label={t("Users added")}
          value={summary.successfullyAdded}
          icon={CheckCircleIcon}
          tone="green"
        />
        <MetricCard
          label={t("Rows with issues")}
          value={summary.failedRows}
          icon={ExclamationTriangleIcon}
          tone={summary.failedRows ? "red" : "green"}
        />
      </div>
      {problematicRows.length > 0 && <ProblemRows rows={problematicRows} />}
      {successfullyAddedUsers.length > 0 && (
        <AddedUsers entries={successfullyAddedUsers} />
      )}
    </section>
  );
}

export default BulkUploadReport;
