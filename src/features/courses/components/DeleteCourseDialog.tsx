import { t } from "../../../shared/i18n/i18n.ts";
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
      title={t("Delete {name}?", { name: course.name })}
      message={t("This action cannot be undone.")}
      confirmLabel={t("Delete")}
      pendingLabel={t("Deleting…")}
      isPending={deleteCourse.isPending}
      error={deleteCourse.error}
      onCancel={onCancel}
      onConfirm={() =>
        deleteCourse.mutate(course.id, {
          onSuccess: () =>
            onDeleted(t("{name} deleted successfully.", { name: course.name })),
        })
      }
    />
  );
}

export default DeleteCourseDialog;
