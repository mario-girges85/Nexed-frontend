import { useDoctors } from "../../doctors/hooks/useDoctors.ts";
import { useMajors } from "../../majors/hooks/useMajors.ts";
import type { Course } from "../api/courseAdapter.ts";
import { findDependentIds } from "../prerequisites.ts";
import { useCourses } from "./useCourses.ts";

interface Option {
  value: string;
  label: string;
}

/** Keeps the saved choice selectable even if its option list did not load. */
function includeCurrent(options: Option[], id?: number | null, name?: string) {
  const value = String(id ?? "");
  if (!value || options.some((option) => option.value === value)) {
    return options;
  }
  return [{ value, label: name || `#${value}` }, ...options];
}

export function useCourseFormOptions(course: Course | null) {
  const majors = useMajors();
  const doctors = useDoctors();
  const courses = useCourses();
  const failedQueries = [majors, doctors, courses].filter(
    ({ isError }) => isError,
  );

  const dependentIds = course
    ? findDependentIds(courses.data ?? [], course.id)
    : new Set<number>();
  const prerequisiteCourses = (
    courses.data ??
    course?.prerequisites ??
    []
  ).filter(({ id }) => id !== course?.id);

  return {
    majorOptions: includeCurrent(
      (majors.data ?? []).map(({ id, name }) => ({
        value: String(id),
        label: name,
      })),
      course?.majorId,
      course?.majorName,
    ),
    doctorOptions: includeCurrent(
      (doctors.data ?? []).map(({ id, name }) => ({
        value: String(id),
        label: `${name} (#${id})`,
      })),
      course?.doctorId,
      course?.doctorName,
    ),
    prerequisiteOptions: prerequisiteCourses.map(({ id, name }) => ({
      value: String(id),
      label: name,
      isDependent: dependentIds.has(id),
    })),
    prerequisitesStatus: courses.status,
    hasFailed: failedQueries.length > 0,
    retry: () => failedQueries.forEach((query) => query.refetch()),
  };
}
