import { AcademicCapIcon } from "@heroicons/react/24/outline";
import { Card, Typography } from "../../../shared/ui/material.js";

const FACTS = [
  { label: "Course code", getValue: ({ code }) => code },
  { label: "Major", getValue: ({ majorName }) => majorName },
  {
    label: "Doctor",
    getValue: ({ doctorName, doctorId }) =>
      doctorName || (doctorId === null ? "Unassigned" : `#${doctorId}`),
  },
  { label: "Credit hours", getValue: ({ hours }) => hours },
  { label: "Required hours", getValue: ({ requiredHours }) => requiredHours },
  {
    label: "Prerequisites",
    getValue: ({ prerequisites }) =>
      prerequisites.map(({ name }) => name).join(", ") || "None",
  },
];

function CourseDetails({ course, actions }) {
  return (
    <Card className="max-w-3xl p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700">
          <AcademicCapIcon className="h-7 w-7" />
        </span>
        <div>
          <Typography as="h2" variant="h4" color="blue-gray">
            {course.name}
          </Typography>
          <Typography color="gray" className="mt-1 font-normal">
            Course #{course.id}
          </Typography>
        </div>
      </div>
      <dl className="mt-8 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
        {FACTS.map(({ label, getValue }) => (
          <div key={label}>
            <dt className="text-sm text-slate-500">{label}</dt>
            <dd className="mt-1 font-medium text-slate-900">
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
