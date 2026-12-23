import { useDoctors } from "../../doctors/hooks/useDoctors.js";
import { useMajors } from "../../majors/hooks/useMajors.js";
import { useCourses } from "./useCourses.js";

const toOptions = (items, describe = ({ name }) => name) =>
  (items ?? []).map((item) => ({
    value: String(item.id),
    label: describe(item),
  }));

/** Keeps the saved choice selectable even if its option list did not load. */
function includeCurrent(options, id, name) {
  const value = String(id ?? "");
  if (!value || options.some((option) => option.value === value)) {
    return options;
  }
  return [{ value, label: name || `#${value}` }, ...options];
}

export function useCourseFormOptions(course) {
  const majors = useMajors();
  const doctors = useDoctors();
  const courses = useCourses();
  const failedQueries = [majors, doctors, courses].filter(
    ({ isError }) => isError,
  );

  return {
    majorOptions: includeCurrent(
      toOptions(majors.data),
      course?.majorId,
      course?.majorName,
    ),
    doctorOptions: includeCurrent(
      toOptions(doctors.data, ({ id, name }) => `${name} (#${id})`),
      course?.doctorId,
      course?.doctorName,
    ),
    prerequisiteOptions: toOptions(
      (courses.data ?? course?.prerequisites)?.filter(
        ({ id }) => id !== course?.id,
      ),
    ),
    prerequisitesStatus: courses.status,
    hasFailed: failedQueries.length > 0,
    retry: () => failedQueries.forEach((query) => query.refetch()),
  };
}
