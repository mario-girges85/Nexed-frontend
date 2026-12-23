import { t } from "../i18n/i18n.ts";
import ConfirmDialog from "./ConfirmDialog.tsx";

interface DiscardChangesDialogProps {
  title: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function DiscardChangesDialog({
  title,
  confirmLabel,
  onConfirm,
  onCancel,
}: DiscardChangesDialogProps) {
  return (
    <ConfirmDialog
      title={title}
      message={t("Your unsaved changes will be lost.")}
      confirmLabel={confirmLabel}
      cancelLabel={t("Keep editing")}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}

export default DiscardChangesDialog;
