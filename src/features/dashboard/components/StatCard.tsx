import type { Stat } from "../data/sampleData.ts";
import { ArrowTrendingUpIcon } from "@heroicons/react/24/outline";

interface StatCardProps {
  stat: Stat;
}

function StatCard({ stat }: StatCardProps) {
  const Icon = stat.icon;
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <div className={`p-2.5 rounded-lg ${stat.color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
          <ArrowTrendingUpIcon className="w-3 h-3" />
          <bdi dir="auto">{stat.change}</bdi>
        </span>
      </div>
      <div className="mt-4">
        <p className="text-sm font-medium text-slate-500">{stat.title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
      </div>
    </div>
  );
}

export default StatCard;
