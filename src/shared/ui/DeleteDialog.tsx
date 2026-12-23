import type { UseMutationResult } from "@tanstack/react-query";
import { t } from "../i18n/i18n.ts";
import ConfirmDialog from "./ConfirmDialog.tsx";

export interface DeleteDialogProps {
  item: { id: number; name: string };
  onDeleted: (message: string) => void;
  onCancel: () => void;
}

function DeleteDialog({
  item: { id, name },
  mutation,
  onDeleted,
  onCancel,
}: DeleteDialogProps & { mutation: UseMutationResult<void, Error, number> }) {
  return (
    <ConfirmDialog
      title={t("Delete {name}?", { name })}
      message={t("This action cannot be undone.")}
      confirmLabel={t("Delete")}
      pendingLabel={t("Deleting…")}
      isPending={mutation.isPending}
      error={mutation.error}
      onCancel={onCancel}
      onConfirm={() =>
        mutation.mutate(id, {
          onSuccess: () =>
            onDeleted(t("{name} deleted successfully.", { name })),
        })
      }
    />
  );
}

export default DeleteDialog;
