import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  Award,
  Bell,
  Search,
  TrendingUp,
  Clock,
  CheckCircle2,
  MoreVertical,
  GraduationCap,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// --- Static Mock Data ---
const performanceData = [
  { month: "Sep", avgScore: 78, attendance: 92 },
  { month: "Oct", avgScore: 81, attendance: 94 },
  { month: "Nov", avgScore: 79, attendance: 91 },
  { month: "Dec", avgScore: 85, attendance: 95 },
  { month: "Jan", avgScore: 87, attendance: 96 },
  { month: "Feb", avgScore: 90, attendance: 97 },
];

const stats = [
  {
    title: "Total Students",
    value: "2,845",
    change: "+4.5%",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Active Courses",
    value: "64",
    change: "+2 new",
    icon: BookOpen,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Avg. Attendance",
    value: "94.8%",
    change: "+1.2%",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Avg. GPA / Score",
    value: "88.4%",
    change: "+3.1%",
    icon: Award,
    color: "bg-amber-50 text-amber-600",
  },
];

const upcomingClasses = [
  {
    id: 1,
    subject: "Advanced Calculus II",
    instructor: "Dr. Sarah Jenkins",
    time: "09:00 AM - 10:30 AM",
    room: "Hall B-204",
    status: "In Progress",
  },
  {
    id: 2,
    subject: "Data Structures & Algorithms",
    instructor: "Prof. Omar Hassan",
    time: "11:00 AM - 12:30 PM",
    room: "Lab 3",
    status: "Upcoming",
  },
  {
    id: 3,
    subject: "Modern World History",
    instructor: "Dr. Elena Rostova",
    time: "02:00 PM - 03:15 PM",
    room: "Room 108",
    status: "Upcoming",
  },
];

const studentsList = [
  {
    id: "STU-1042",
    name: "Mariam Tarek",
    grade: "Grade 12",
    course: "Computer Science",
    progress: 92,
    status: "Honor Roll",
  },
  {
    id: "STU-1089",
    name: "Liam O’Connor",
    grade: "Grade 11",
    course: "Applied Physics",
    progress: 84,
    status: "Active",
  },
  {
    id: "STU-1104",
    name: "Youssef Adel",
    grade: "Grade 12",
    course: "Mathematics",
    progress: 76,
    status: "Needs Review",
  },
  {
    id: "STU-1120",
    name: "Chloe Bennett",
    grade: "Grade 10",
    course: "Biology",
    progress: 95,
    status: "Honor Roll",
  },
];

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Courses", icon: BookOpen },
    { name: "Schedule", icon: Calendar },
    { name: "Grades & Exams", icon: Award },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-slate-200">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Nexed
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveNav(item.name)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-4 m-4 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
            Fall Semester
          </p>
          <p className="mt-1 text-sm font-medium">
            Midterm reports are ready for faculty review.
          </p>
          <button className="mt-3 w-full py-1.5 px-3 bg-white/15 hover:bg-white/25 rounded-lg text-xs font-semibold transition">
            Download Summary
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">{activeNav}</h1>
            <p className="text-xs text-slate-500">
              Academic Year 2026–2027 • Overview
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search students, courses..."
                className="pl-9 pr-4 py-2 text-sm bg-slate-100 border border-transparent focus:border-indigo-500 focus:bg-white rounded-lg outline-none transition w-64"
              />
            </div>

            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
            </button>

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm">
                AD
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-semibold text-slate-800 leading-none">
                  Admin Dean
                </p>
                <p className="text-xs text-slate-500 mt-1">Academic Office</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="p-6 space-y-6 max-w-7xl w-full mx-auto">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.title}
                  className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-lg ${stat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <TrendingUp className="w-3 h-3" />
                      {stat.change}
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {stat.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chart & Schedule Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Academic Performance Chart */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Academic Performance & Attendance
                  </h2>
                  <p className="text-xs text-slate-500">
                    Monthly average exam scores vs. student attendance (%)
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                    Avg Score
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    Attendance
                  </span>
                </div>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient
                        id="scoreGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#4f46e5"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="95%"
                          stopColor="#4f46e5"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12, fill: "#64748b" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[60, 100]}
                      tick={{ fontSize: 12, fill: "#64748b" }}
                      axisLine={false}
                      tickLine={false}
                    />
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
                      dataKey="attendance"
                      stroke="#10b981"
                      strokeWidth={2}
                      fillOpacity={0}
                    />
                    <Area
                      type="monotone"
                      dataKey="avgScore"
                      stroke="#4f46e5"
                      strokeWidth={2.5}
                      fill="url(#scoreGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Today's Classes */}
            <div className="bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">
                  Today&apos;s Classes
                </h2>
                <span className="text-xs font-medium text-indigo-600 hover:underline cursor-pointer">
                  Full Timetable
                </span>
              </div>

              <div className="space-y-4 flex-1">
                {upcomingClasses.map((cls) => (
                  <div
                    key={cls.id}
                    className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-50 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {cls.subject}
                      </h3>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                          cls.status === "In Progress"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {cls.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {cls.instructor} • {cls.room}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-2.5 font-medium">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      {cls.time}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Student Performance Table */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Student Progress Overview
                </h2>
                <p className="text-xs text-slate-500">
                  Recent term coursework completion and standing
                </p>
              </div>
              <button className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition">
                Export CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                    <th className="py-3 px-6 font-semibold">Student</th>
                    <th className="py-3 px-6 font-semibold">Grade Level</th>
                    <th className="py-3 px-6 font-semibold">Primary Track</th>
                    <th className="py-3 px-6 font-semibold">Course Progress</th>
                    <th className="py-3 px-6 font-semibold">Status</th>
                    <th className="py-3 px-6 text-right font-semibold"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {studentsList.map((student) => (
                    <tr
                      key={student.id}
                      className="hover:bg-slate-50/70 transition"
                    >
                      <td className="py-3.5 px-6">
                        <p className="font-semibold text-slate-900">
                          {student.name}
                        </p>
                        <p className="text-xs text-slate-400">{student.id}</p>
                      </td>
                      <td className="py-3.5 px-6 text-slate-600">
                        {student.grade}
                      </td>
                      <td className="py-3.5 px-6 text-slate-600">
                        {student.course}
                      </td>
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
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            student.status === "Honor Roll"
                              ? "bg-indigo-50 text-indigo-700"
                              : student.status === "Active"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <button className="p-1 text-slate-400 hover:text-slate-700 rounded">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
