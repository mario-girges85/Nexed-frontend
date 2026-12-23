import ConfirmDialog from "../../../shared/ui/ConfirmDialog.jsx";
import { useDeleteCourse } from "../hooks/useCourses.js";

function DeleteCourseDialog({ course, onDeleted, onCancel }) {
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
