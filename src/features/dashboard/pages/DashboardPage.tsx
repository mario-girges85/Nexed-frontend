import { t } from "../../../shared/i18n/i18n.ts";
import { usePageMain } from "../../../shared/hooks/usePageMain.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import DashboardHeader from "../components/DashboardHeader.tsx";
import DashboardSidebar from "../components/DashboardSidebar.tsx";
import PerformanceChart from "../components/PerformanceChart.tsx";
import StatCard from "../components/StatCard.tsx";
import StudentProgressTable from "../components/StudentProgressTable.tsx";
import TodaysClasses from "../components/TodaysClasses.tsx";
import {
  PERFORMANCE,
  STATS,
  STUDENTS,
  TODAYS_CLASSES,
} from "../data/sampleData.ts";

const TITLE = t("Dashboard");

function DashboardPage() {
  const mainProps = usePageMain(TITLE);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <DashboardSidebar activeItem="Dashboard" />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader title={TITLE} />
        <main
          {...mainProps}
          className="outline-hidden p-6 space-y-6 max-w-7xl w-full mx-auto"
        >
          <Alert tone="warning">
            <strong>{t("Sample data.")}</strong>{" "}
            {t(
              "The figures, classes and students on this page are examples, not real records.",
            )}
          </Alert>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((stat) => (
              <StatCard key={stat.title} stat={stat} />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <PerformanceChart data={PERFORMANCE} />
            <TodaysClasses classes={TODAYS_CLASSES} />
          </div>
          <StudentProgressTable students={STUDENTS} />
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;
