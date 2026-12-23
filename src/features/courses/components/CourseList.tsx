import { t } from "../../../shared/i18n/i18n.ts";
import type { ReactNode } from "react";
import type { Course } from "../api/courseAdapter.ts";
import { useSearchableList } from "../../../shared/hooks/useSearchableList.ts";
import Card from "../../../shared/ui/Card.tsx";
import Pagination from "../../../shared/ui/Pagination.tsx";
import SearchField from "../../../shared/ui/SearchField.tsx";
import CourseCard from "./CourseCard.tsx";

const getSearchValues = ({ id, name, code, majorName, doctorName }: Course) => [
  id,
  name,
  code,
  majorName,
  doctorName,
];

interface EmptyMessageProps {
  children: ReactNode;
}

function EmptyMessage({ children }: EmptyMessageProps) {
  return (
    <Card className="p-8 text-center">
      <p className="text-blue-gray-900">{children}</p>
    </Card>
  );
}

interface CourseListProps {
  courses: Course[];
  onEdit?: (course: Course) => void;
  onDelete?: (course: Course) => void;
}

/** Shows the edit and delete buttons only when their handlers are given. */
function CourseList({ courses, onEdit, onDelete }: CourseListProps) {
  const list = useSearchableList(courses, getSearchValues);

  if (courses.length === 0) {
    return <EmptyMessage>{t("No courses have been added yet.")}</EmptyMessage>;
  }
  return (
    <>
      <div className="mb-5 flex justify-end">
        <SearchField
          label={t("Search courses")}
          value={list.search}
          onChange={list.setSearch}
        />
      </div>
      {list.visibleItems.length === 0 && (
        <EmptyMessage>{t("No courses match your search.")}</EmptyMessage>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.visibleItems.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      {list.totalPages > 1 && (
        <Pagination
          page={list.page}
          totalPages={list.totalPages}
          onPageChange={list.setPage}
          className="mt-6"
        />
      )}
    </>
  );
}

export default CourseList;
