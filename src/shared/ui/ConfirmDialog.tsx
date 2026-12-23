import { t } from "../i18n/i18n.ts";
import { useEffect, useId, useRef } from "react";
import Alert from "./Alert.tsx";
import Button from "./Button.tsx";

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  pendingLabel?: string;
  cancelLabel?: string;
  isPending?: boolean;
  error?: Error | null;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Mount it to ask; unmount it to dismiss. Failures stay visible inside it. */
function ConfirmDialog({
  title,
  message,
  confirmLabel,
  pendingLabel,
  cancelLabel = t("Cancel"),
  isPending,
  error,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  // Browsers may close a dialog on a repeated Escape without allowing
  // onCancel to prevent it.
  const handleClose = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    if (isPending) dialog.showModal();
    else onCancel();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!isPending) onCancel();
      }}
      onClose={handleClose}
      className="m-auto w-full max-w-md rounded-2xl p-6 shadow-xl backdrop:bg-slate-900/40"
    >
      <h2
        id={titleId}
        className="wrap-anywhere text-lg font-semibold text-slate-900"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm text-slate-600">{message}</p>
      {error && (
        <Alert tone="error" className="mt-4">
          {error.message}
        </Alert>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="text" onClick={onCancel} disabled={isPending}>
          {cancelLabel}
        </Button>
        <Button color="red" onClick={onConfirm} disabled={isPending}>
          {isPending ? pendingLabel : confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
