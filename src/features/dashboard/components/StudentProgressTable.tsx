import { t } from "../../../shared/i18n/i18n.ts";
import type { Student } from "../data/sampleData.ts";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";

const STATUS_STYLES = {
  "Honor Roll": "bg-indigo-50 text-indigo-700",
  Active: "bg-emerald-50 text-emerald-700",
  "Needs Review": "bg-amber-50 text-amber-700",
};

interface StudentProgressTableProps {
  students: Student[];
}

function StudentProgressTable({ students }: StudentProgressTableProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            {t("Student Progress Overview")}
          </h2>
          <p className="text-xs text-slate-500">
            {t("Recent term coursework completion and standing")}
          </p>
        </div>
        <button
          type="button"
          disabled
          className="disabled:opacity-60 disabled:pointer-events-none text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
        >
          {t("Export CSV")}
        </button>
      </div>

      {/* `relative` keeps the visually hidden label inside the scroll area. */}
      <div className="relative overflow-x-auto">
        <table className="w-full text-start border-collapse">
          <thead>
            <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
              <th className="py-3 px-6 font-semibold">{t("Student")}</th>
              <th className="py-3 px-6 font-semibold">{t("Grade Level")}</th>
              <th className="py-3 px-6 font-semibold">{t("Primary Track")}</th>
              <th className="py-3 px-6 font-semibold">
                {t("Course Progress")}
              </th>
              <th className="py-3 px-6 font-semibold">{t("Status")}</th>
              <th className="py-3 px-6">
                <span className="sr-only">{t("Actions")}</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/70 transition">
                <td className="py-3.5 px-6">
                  <p className="font-semibold text-slate-900">{student.name}</p>
                  <p className="text-xs text-slate-500">{student.id}</p>
                </td>
                <td className="py-3.5 px-6 text-slate-600">{student.grade}</td>
                <td className="py-3.5 px-6 text-slate-600">{student.course}</td>
                <td className="py-3.5 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full"
                        style={{ width: `${student.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      {student.progress}%
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-6">
                  <span
                    className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[student.status]}`}
                  >
                    {t(student.status)}
                  </span>
                </td>
                <td className="py-3.5 px-6 text-end">
                  <button
                    type="button"
                    disabled
                    aria-label={t("More options for {name}", {
                      name: student.name,
                    })}
                    className="disabled:opacity-60 disabled:pointer-events-none p-1 text-slate-500 hover:text-slate-700 rounded-sm"
                  >
                    <EllipsisVerticalIcon className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentProgressTable;
