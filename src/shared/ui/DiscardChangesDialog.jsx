import ConfirmDialog from "./ConfirmDialog.jsx";

function DiscardChangesDialog({ title, confirmLabel, onConfirm, onCancel }) {
  return (
    <ConfirmDialog
      title={title}
      message="Your unsaved changes will be lost."
      confirmLabel={confirmLabel}
      cancelLabel="Keep editing"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}

export default DiscardChangesDialog;
