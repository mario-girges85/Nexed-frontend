import SubjectIcon from "../../../shared/ui/SubjectIcon.tsx";
import ItemActions from "../../../shared/ui/ItemActions.tsx";
import { PATHS } from "../../../shared/paths.ts";
import { formatCount, t } from "../../../shared/i18n/i18n.ts";
import type { Course } from "../api/courseAdapter.ts";
import { ClockIcon } from "@heroicons/react/24/outline";
import { Link, generatePath, useLocation } from "react-router-dom";
import Card from "../../../shared/ui/Card.tsx";

interface CourseCardProps {
  course: Course;
  onEdit?: (course: Course) => void;
  onDelete?: (course: Course) => void;
}

/** Shows the edit and delete buttons only when their handlers are given. */
function CourseCard({ course, onEdit, onDelete }: CourseCardProps) {
  const { pathname, search } = useLocation();
  return (
    <Card elevation="interactive" className="h-full p-6">
      <Link
        to={generatePath(PATHS.course, { courseId: String(course.id) })}
        // Lets the details page link back to the same search and page.
        state={pathname === PATHS.courses ? { listSearch: search } : undefined}
        className="group block rounded-lg focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <SubjectIcon size="md" />
          <span className="wrap-anywhere rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {course.code || `#${course.id}`}
          </span>
        </div>
        <h2 className="wrap-anywhere text-xl font-semibold text-blue-gray-900 group-hover:text-blue-900">
          {course.name}
        </h2>
        <p className="wrap-anywhere mt-2 min-h-6 text-sm text-gray-700">
          {course.majorName || t("Academic course")}
        </p>
        <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
          <ClockIcon className="h-4 w-4 text-blue-800" />
          {formatCount(course.hours ?? 0, "credit hour")}
          <span className="ms-auto font-medium text-blue-800">
            {t("Details →")}
          </span>
        </div>
      </Link>
      {(onEdit || onDelete) && (
        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
          <ItemActions
            name={course.name}
            onEdit={onEdit && (() => onEdit(course))}
            onDelete={onDelete && (() => onDelete(course))}
          />
        </div>
      )}
    </Card>
  );
}

export default CourseCard;
