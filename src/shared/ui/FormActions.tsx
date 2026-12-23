import { t } from "../i18n/i18n.ts";
import Button from "./Button.tsx";

interface FormActionsProps {
  submitLabel: string;
  savingLabel: string;
  isSaving: boolean;
  onCancel: () => void;
}

function FormActions({
  submitLabel,
  savingLabel,
  isSaving,
  onCancel,
}: FormActionsProps) {
  return (
    <div className="flex justify-end gap-2 sm:col-span-2">
      <Button
        type="button"
        variant="text"
        onClick={onCancel}
        disabled={isSaving}
      >
        {t("Cancel")}
      </Button>
      <Button type="submit" disabled={isSaving}>
        {isSaving ? savingLabel : submitLabel}
      </Button>
    </div>
  );
}

export default FormActions;
