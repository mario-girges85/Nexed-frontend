import Button from "./Button.jsx";

function FormActions({ submitLabel, savingLabel, isSaving, onCancel }) {
  return (
    <div className="flex justify-end gap-2 sm:col-span-2">
      <Button
        type="button"
        variant="text"
        onClick={onCancel}
        disabled={isSaving}
      >
        Cancel
      </Button>
      <Button type="submit" disabled={isSaving}>
        {isSaving ? savingLabel : submitLabel}
      </Button>
    </div>
  );
}

export default FormActions;
