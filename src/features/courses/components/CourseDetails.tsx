import { t } from "../../../shared/i18n/i18n.ts";
import type { ReactNode } from "react";
import type { Course } from "../api/courseAdapter.ts";
import { AcademicCapIcon } from "@heroicons/react/24/outline";
import Card from "../../../shared/ui/Card.tsx";
import Heading from "../../../shared/ui/Heading.tsx";

const FACTS: {
  label: string;
  getValue: (course: Course) => string | number | null;
}[] = [
  { label: t("Course code"), getValue: ({ code }) => code },
  { label: t("Major"), getValue: ({ majorName }) => majorName },
  {
    label: t("Doctor"),
    getValue: ({ doctorName, doctorId }) =>
      doctorName || (doctorId === null ? t("Unassigned") : `#${doctorId}`),
  },
  { label: t("Credit hours"), getValue: ({ hours }) => hours },
  {
    label: t("Required hours"),
    getValue: ({ requiredHours }) => requiredHours,
  },
  {
    label: t("Prerequisites"),
    getValue: ({ prerequisites }) =>
      prerequisites.map(({ name }) => name).join(", ") || t("None"),
  },
];

interface CourseDetailsProps {
  course: Course;
  actions?: ReactNode;
}

function CourseDetails({ course, actions }: CourseDetailsProps) {
  return (
    <Card className="max-w-3xl p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-800">
          <AcademicCapIcon className="h-7 w-7" />
        </span>
        <div>
          <Heading as="h2" size="lg">
            {course.name}
          </Heading>
          <p className="mt-1 leading-relaxed">
            {t("Course #{id}", { id: course.id })}
          </p>
        </div>
      </div>
      <dl className="mt-8 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
        {FACTS.map(({ label, getValue }) => (
          <div key={label}>
            <dt className="text-sm text-slate-500">{label}</dt>
            <dd className="wrap-anywhere mt-1 font-medium text-slate-900">
              {getValue(course) ?? "—"}
            </dd>
          </div>
        ))}
      </dl>
      {actions && (
        <div className="mt-7 flex gap-2 border-t border-slate-100 pt-4">
          {actions}
        </div>
      )}
    </Card>
  );
}

export default CourseDetails;
