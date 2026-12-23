import {
  BookOpenIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  Squares2X2Icon,
  TrophyIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { t } from "../../../shared/i18n/i18n.ts";
import type { IconType } from "../../../shared/ui/types.ts";

export interface Stat {
  title: string;
  value: string;
  change: string;
  icon: IconType;
  color: string;
}

export interface ScheduledClass {
  id: number;
  subject: string;
  instructor: string;
  time: string;
  room: string;
  status: "In Progress" | "Upcoming";
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  course: string;
  progress: number;
  status: "Honor Roll" | "Active" | "Needs Review";
}

// Placeholder content: replace with API queries once the endpoints exist.
export const PERFORMANCE = [
  { month: t("Sep"), avgScore: 78, attendance: 92 },
  { month: t("Oct"), avgScore: 81, attendance: 94 },
  { month: t("Nov"), avgScore: 79, attendance: 91 },
  { month: t("Dec"), avgScore: 85, attendance: 95 },
  { month: t("Jan"), avgScore: 87, attendance: 96 },
  { month: t("Feb"), avgScore: 90, attendance: 97 },
];

export const STATS: Stat[] = [
  {
    title: t("Total Students"),
    value: "2,845",
    change: "+4.5%",
    icon: UserGroupIcon,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: t("Active Courses"),
    value: "64",
    change: t("+2 new"),
    icon: BookOpenIcon,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: t("Avg. Attendance"),
    value: "94.8%",
    change: "+1.2%",
    icon: CheckCircleIcon,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: t("Avg. GPA / Score"),
    value: "88.4%",
    change: "+3.1%",
    icon: TrophyIcon,
    color: "bg-amber-50 text-amber-600",
  },
];

export const TODAYS_CLASSES: ScheduledClass[] = [
  {
    id: 1,
    subject: t("Advanced Calculus II"),
    instructor: "Dr. Sarah Jenkins",
    time: "09:00 AM - 10:30 AM",
    room: "Hall B-204",
    status: "In Progress",
  },
  {
    id: 2,
    subject: t("Data Structures & Algorithms"),
    instructor: "Prof. Omar Hassan",
    time: "11:00 AM - 12:30 PM",
    room: "Lab 3",
    status: "Upcoming",
  },
  {
    id: 3,
    subject: t("Modern World History"),
    instructor: "Dr. Elena Rostova",
    time: "02:00 PM - 03:15 PM",
    room: "Room 108",
    status: "Upcoming",
  },
];

export const STUDENTS: Student[] = [
  {
    id: "STU-1042",
    name: "Mariam Tarek",
    grade: t("Grade 12"),
    course: t("Computer Science"),
    progress: 92,
    status: "Honor Roll",
  },
  {
    id: "STU-1089",
    name: "Liam O’Connor",
    grade: t("Grade 11"),
    course: t("Applied Physics"),
    progress: 84,
    status: "Active",
  },
  {
    id: "STU-1104",
    name: "Youssef Adel",
    grade: t("Grade 12"),
    course: t("Mathematics"),
    progress: 76,
    status: "Needs Review",
  },
  {
    id: "STU-1120",
    name: "Chloe Bennett",
    grade: t("Grade 10"),
    course: t("Biology"),
    progress: 95,
    status: "Honor Roll",
  },
];

export const NAV_ITEMS = [
  { name: "Dashboard", icon: Squares2X2Icon },
  { name: "Students", icon: UserGroupIcon },
  { name: "Courses", icon: BookOpenIcon },
  { name: "Schedule", icon: CalendarDaysIcon },
  { name: "Grades & Exams", icon: TrophyIcon },
];
