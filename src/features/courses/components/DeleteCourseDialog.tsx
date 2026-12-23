import type { Course } from "../api/courseAdapter.ts";
import ConfirmDialog from "../../../shared/ui/ConfirmDialog.tsx";
import { useDeleteCourse } from "../hooks/useCourses.ts";

interface DeleteCourseDialogProps {
  course: Course;
  onDeleted: (message: string) => void;
  onCancel: () => void;
}

function DeleteCourseDialog({
  course,
  onDeleted,
  onCancel,
}: DeleteCourseDialogProps) {
  const deleteCourse = useDeleteCourse();
  return (
    <ConfirmDialog
      title={`Delete ${course.name}?`}
      message="This action cannot be undone."
      confirmLabel="Delete"
      pendingLabel="Deleting…"
      isPending={deleteCourse.isPending}
      error={deleteCourse.error}
      onCancel={onCancel}
      onConfirm={() =>
        deleteCourse.mutate(course.id, {
          onSuccess: () => onDeleted(`${course.name} deleted successfully.`),
        })
      }
    />
  );
}

export default DeleteCourseDialog;
