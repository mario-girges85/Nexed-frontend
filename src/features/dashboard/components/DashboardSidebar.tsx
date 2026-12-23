import { SHORT_APP_NAME } from "../../../shared/brand.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import { AcademicCapIcon } from "@heroicons/react/24/outline";
import { NAV_ITEMS } from "../data/sampleData.ts";

interface DashboardSidebarProps {
  activeItem: string;
}

function DashboardSidebar({ activeItem }: DashboardSidebarProps) {
  return (
    <aside className="hidden md:flex md:w-64 md:flex-col bg-white border-e border-slate-200">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
        <div className="p-2 bg-indigo-600 rounded-lg text-white">
          <AcademicCapIcon className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">
          {SHORT_APP_NAME}
        </span>
      </div>

      <nav
        aria-label={t("Dashboard sections")}
        className="flex-1 px-4 py-6 space-y-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;
          return (
            <button
              type="button"
              key={item.name}
              aria-current={isActive ? "page" : undefined}
              disabled={!isActive}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-60 disabled:pointer-events-none ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="w-5 h-5" />
              {t(item.name)}
            </button>
          );
        })}
      </nav>

      <div className="p-4 m-4 rounded-xl bg-linear-to-br from-indigo-600 to-blue-700 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
          {t("Fall Semester")}
        </p>
        <p className="mt-1 text-sm font-medium">
          {t("Midterm reports are ready for faculty review.")}
        </p>
        <button
          type="button"
          disabled
          className="mt-3 w-full disabled:opacity-60 disabled:pointer-events-none py-1.5 px-3 bg-white/15 hover:bg-white/25 rounded-lg text-xs font-semibold transition"
        >
          {t("Download Summary")}
        </button>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
