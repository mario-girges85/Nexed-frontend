import DeleteDialog, {
  type DeleteDialogProps,
} from "../../../shared/ui/DeleteDialog.tsx";
import { useDeleteMajor } from "../hooks/useMajors.ts";

const DeleteMajorDialog = (props: DeleteDialogProps) => (
  <DeleteDialog {...props} mutation={useDeleteMajor()} />
);

export default DeleteMajorDialog;
