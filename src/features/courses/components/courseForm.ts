import { t } from "../../../shared/i18n/i18n.ts";
import { type CourseInput, sortIds } from "../api/courseAdapter.ts";

/** Form controls hold strings; these convert to and from the course model. */
export function toFormValues(course: CourseInput | null) {
  return {
    name: course?.name ?? "",
    code: course?.code ?? "",
    hours: String(course?.hours ?? ""),
    requiredHours: String(course?.requiredHours ?? ""),
    majorId: String(course?.majorId ?? ""),
    doctorId: String(course?.doctorId ?? ""),
    prerequisiteIds: (course?.prerequisiteIds ?? []).map(String),
  };
}

export function fromFormValues(form: ReturnType<typeof toFormValues>) {
  return {
    name: form.name.trim(),
    code: form.code.trim(),
    hours: Number(form.hours),
    requiredHours: Number(form.requiredHours),
    majorId: Number(form.majorId),
    doctorId: form.doctorId ? Number(form.doctorId) : null,
    prerequisiteIds: sortIds(form.prerequisiteIds.map(Number)),
  };
}

export function validateCourse({
  name,
  code,
}: Pick<CourseInput, "name" | "code">) {
  if (!name) return t("Course name cannot be empty.");
  if (!code) return t("Course code cannot be empty.");
  return "";
}
