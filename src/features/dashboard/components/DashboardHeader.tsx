import { t } from "../../../shared/i18n/i18n.ts";
import { BellIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";

interface DashboardHeaderProps {
  title: string;
}

function DashboardHeader({ title }: DashboardHeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        <p className="text-xs text-slate-500">
          {t("Academic Year 2026–2027 • Overview")}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <MagnifyingGlassIcon className="w-4 h-4 text-slate-500 absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            disabled
            aria-label={t("Search students and courses")}
            placeholder={t("Search students, courses...")}
            className="ps-9 pe-4 py-2 text-sm bg-slate-100 border border-transparent focus:border-indigo-500 focus:bg-white rounded-lg outline-hidden transition w-64 disabled:opacity-60 disabled:pointer-events-none"
          />
        </div>

        <button
          type="button"
          disabled
          aria-label={t("Notifications")}
          className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition disabled:opacity-60 disabled:pointer-events-none"
        >
          <BellIcon className="w-5 h-5" />
          <span className="absolute top-1.5 end-1.5 w-2 h-2 bg-rose-500 rounded-full" />
        </button>

        <div className="flex items-center gap-2.5 ps-2 border-s border-slate-200">
          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm">
            AD
          </div>
          <div className="hidden lg:block text-start">
            <p className="text-sm font-semibold text-slate-800 leading-none">
              {t("Admin Dean")}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {t("Academic Office")}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
