import SectionTitle from "./SectionTitle.tsx";
import { t } from "../../../shared/i18n/i18n.ts";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SERIES = {
  avgScore: { dataKey: "avgScore", name: t("Avg Score"), stroke: "#4f46e5" },
  attendance: {
    dataKey: "attendance",
    name: t("Attendance"),
    stroke: "#10b981",
  },
};

const AXIS_STYLE = {
  tick: { fontSize: 12, fill: "#64748b" },
  axisLine: false,
  tickLine: false,
};

interface PerformanceChartProps {
  data: { month: string; avgScore: number; attendance: number }[];
}

function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs">
      <div className="flex items-center justify-between mb-6">
        <SectionTitle
          title={t("Academic Performance & Attendance")}
          description={t(
            "Monthly average exam scores vs. student attendance (%)",
          )}
        />
        <div className="flex items-center gap-4 text-xs font-medium">
          {Object.values(SERIES).map(({ name, stroke }) => (
            <span
              key={name}
              className="flex items-center gap-1.5 text-slate-600"
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: stroke }}
              />
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* The chart library only draws from left to right. */}
      <div dir="ltr" className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={SERIES.avgScore.stroke}
                  stopOpacity={0.2}
                />
                <stop
                  offset="95%"
                  stopColor={SERIES.avgScore.stroke}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" {...AXIS_STYLE} />
            <YAxis domain={[60, 100]} {...AXIS_STYLE} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              {...SERIES.attendance}
              strokeWidth={2}
              fillOpacity={0}
            />
            <Area
              type="monotone"
              {...SERIES.avgScore}
              strokeWidth={2.5}
              fill="url(#scoreGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PerformanceChart;
