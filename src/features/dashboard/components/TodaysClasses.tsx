import { t } from "../../../shared/i18n/i18n.ts";
import type { ScheduledClass } from "../data/sampleData.ts";
import { ClockIcon } from "@heroicons/react/24/outline";

const STATUS_STYLES = {
  "In Progress": "bg-emerald-100 text-emerald-700",
  Upcoming: "bg-slate-200 text-slate-700",
};

interface TodaysClassesProps {
  classes: ScheduledClass[];
}

function TodaysClasses({ classes }: TodaysClassesProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-slate-900">
          {t("Today's Classes")}
        </h2>
        <button
          type="button"
          disabled
          className="text-xs font-medium text-indigo-600 disabled:opacity-60 disabled:pointer-events-none"
        >
          {t("Full Timetable")}
        </button>
      </div>

      <div className="space-y-4 flex-1">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-50 transition"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                {cls.subject}
              </h3>
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${STATUS_STYLES[cls.status]}`}
              >
                {t(cls.status)}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {cls.instructor} • {cls.room}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-2.5 font-medium">
              <ClockIcon className="w-3.5 h-3.5 text-indigo-500" />
              <bdi>{cls.time}</bdi>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodaysClasses;
