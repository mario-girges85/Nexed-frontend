import { PATHS } from "../../../shared/paths.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import type { Course } from "../../courses/api/courseAdapter.ts";
import { Link } from "react-router-dom";
import CourseCard from "../../courses/components/CourseCard.tsx";

interface AssignedCoursesProps {
  courses: Course[];
}

function AssignedCourses({ courses }: AssignedCoursesProps) {
  return (
    <section className="mt-10" aria-labelledby="staff-courses-heading">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="staff-courses-heading"
            className="text-xl font-semibold text-slate-900"
          >
            {t("Your courses")}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {t("Courses assigned to you.")}
          </p>
        </div>
        <Link
          to={PATHS.courses}
          className="text-sm font-medium text-blue-800 hover:text-blue-900"
        >
          {t("Browse all courses →")}
        </Link>
      </div>
      {courses.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
          {t("No courses are assigned to you yet.")}
        </p>
      )}
    </section>
  );
}

export default AssignedCourses;
