import DeleteDialog, {
  type DeleteDialogProps,
} from "../../../shared/ui/DeleteDialog.tsx";
import { useDeleteCourse } from "../hooks/useCourses.ts";

const DeleteCourseDialog = (props: DeleteDialogProps) => (
  <DeleteDialog {...props} mutation={useDeleteCourse()} />
);

export default DeleteCourseDialog;
