import { t } from "../../../shared/i18n/i18n.ts";
import type { ChangeEvent, SubmitEvent } from "react";
import { useState } from "react";
import { getChanges, hasChanges } from "../../../shared/lib/getChanges.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import FormActions from "../../../shared/ui/FormActions.tsx";
import {
  SelectField,
  TextAreaField,
  TextField,
} from "../../../shared/ui/FormField.tsx";
import Card from "../../../shared/ui/Card.tsx";
import Heading from "../../../shared/ui/Heading.tsx";
import UnsavedChangesGuard from "../../../shared/ui/UnsavedChangesGuard.tsx";
import { type Major, toMajorInput } from "../api/majorAdapter.ts";
import { useSaveMajor } from "../hooks/useMajors.ts";

const EMPTY_MAJOR = { name: "", type: "mainstream", description: "" };

const TYPE_OPTIONS = [
  { value: "mainstream", label: t("Mainstream") },
  { value: "credit", label: t("Credit") },
];

interface MajorFormProps {
  major: Major | null;
  onSaved: (message: string) => void;
  onCancel: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
}

/** Edits `major`, or creates a new one when it is null. */
function MajorForm({
  major,
  onSaved,
  onCancel,
  onDirtyChange,
}: MajorFormProps) {
  const [original] = useState(() =>
    major ? toMajorInput(major) : EMPTY_MAJOR,
  );
  const [form, setForm] = useState(original);
  const [validationError, setValidationError] = useState("");
  const saveMajor = useSaveMajor();
  const error = validationError || saveMajor.error?.message;

  const setField = ({
    target,
  }: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const input = { ...form, name: form.name.trim() };
    const change = major
      ? { id: major.id, values: getChanges(original, input) }
      : { values: input };

    if (!input.name)
      return setValidationError(t("Major name cannot be empty."));
    if (Object.keys(change.values).length === 0) {
      return setValidationError(t("Change at least one field before saving."));
    }
    setValidationError("");
    saveMajor.mutate(change, {
      onSuccess: () =>
        onSaved(
          major
            ? t("Major updated successfully.")
            : t("Major created successfully."),
        ),
    });
  };

  return (
    <Card className="mb-6 p-5 sm:p-7">
      <UnsavedChangesGuard
        isDirty={hasChanges(original, form)}
        onDirtyChange={onDirtyChange}
      />
      <Heading as="h2" size="md" className="mb-5">
        {major ? t("Edit major") : t("Create a major")}
      </Heading>
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={t("Major name")}
          name="name"
          required
          autoFocus
          value={form.name}
          onChange={setField}
          className="sm:col-span-2"
        />
        <SelectField
          label={t("Program type")}
          name="type"
          options={TYPE_OPTIONS}
          value={form.type}
          onChange={setField}
        />
        <TextAreaField
          label={t("Description")}
          name="description"
          isOptional
          rows={3}
          value={form.description}
          onChange={setField}
          className="sm:col-span-2"
        />
        {error && (
          <Alert tone="error" className="sm:col-span-2">
            {error}
          </Alert>
        )}
        <FormActions
          submitLabel={major ? t("Save changes") : t("Create major")}
          savingLabel={t("Saving…")}
          isSaving={saveMajor.isPending}
          onCancel={onCancel}
        />
      </form>
    </Card>
  );
}

export default MajorForm;
