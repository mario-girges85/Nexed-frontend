import {
  BookOpenIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  Squares2X2Icon,
  TrophyIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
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
  { month: "Sep", avgScore: 78, attendance: 92 },
  { month: "Oct", avgScore: 81, attendance: 94 },
  { month: "Nov", avgScore: 79, attendance: 91 },
  { month: "Dec", avgScore: 85, attendance: 95 },
  { month: "Jan", avgScore: 87, attendance: 96 },
  { month: "Feb", avgScore: 90, attendance: 97 },
];

export const STATS: Stat[] = [
  {
    title: "Total Students",
    value: "2,845",
    change: "+4.5%",
    icon: UserGroupIcon,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Active Courses",
    value: "64",
    change: "+2 new",
    icon: BookOpenIcon,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Avg. Attendance",
    value: "94.8%",
    change: "+1.2%",
    icon: CheckCircleIcon,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Avg. GPA / Score",
    value: "88.4%",
    change: "+3.1%",
    icon: TrophyIcon,
    color: "bg-amber-50 text-amber-600",
  },
];

export const TODAYS_CLASSES: ScheduledClass[] = [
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

export const STUDENTS: Student[] = [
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

export const NAV_ITEMS = [
  { name: "Dashboard", icon: Squares2X2Icon },
  { name: "Students", icon: UserGroupIcon },
  { name: "Courses", icon: BookOpenIcon },
  { name: "Schedule", icon: CalendarDaysIcon },
  { name: "Grades & Exams", icon: TrophyIcon },
];
