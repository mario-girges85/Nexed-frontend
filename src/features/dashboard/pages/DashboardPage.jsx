import { useEffect, useState } from "react";
import DashboardHeader from "../components/DashboardHeader.jsx";
import DashboardSidebar from "../components/DashboardSidebar.jsx";
import PerformanceChart from "../components/PerformanceChart.jsx";
import StatCard from "../components/StatCard.jsx";
import StudentProgressTable from "../components/StudentProgressTable.jsx";
import TodaysClasses from "../components/TodaysClasses.jsx";
import {
  PERFORMANCE,
  STATS,
  STUDENTS,
  TODAYS_CLASSES,
} from "../data/sampleData.js";

function DashboardPage() {
  const [activeItem, setActiveItem] = useState("Dashboard");

  useEffect(() => {
    document.title = "Dashboard | Nexed Edu";
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      <DashboardSidebar activeItem={activeItem} onSelect={setActiveItem} />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader title={activeItem} />
        <main className="p-6 space-y-6 max-w-7xl w-full mx-auto">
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
