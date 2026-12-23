import { useState } from "react";
import { getChanges, hasChanges } from "../../../shared/lib/getChanges.ts";
import Alert from "../../../shared/ui/Alert.jsx";
import FormActions from "../../../shared/ui/FormActions.jsx";
import {
  SelectField,
  TextAreaField,
  TextField,
} from "../../../shared/ui/FormField.jsx";
import Card from "../../../shared/ui/Card.jsx";
import Heading from "../../../shared/ui/Heading.jsx";
import UnsavedChangesGuard from "../../../shared/ui/UnsavedChangesGuard.jsx";
import { toMajorInput } from "../api/majorAdapter.ts";
import { useSaveMajor } from "../hooks/useMajors.js";

const EMPTY_MAJOR = { name: "", type: "mainstream", description: "" };

const TYPE_OPTIONS = [
  { value: "mainstream", label: "Mainstream" },
  { value: "credit", label: "Credit" },
];

/** Edits `major`, or creates a new one when it is null. */
function MajorForm({ major, onSaved, onCancel, onDirtyChange }) {
  const [original] = useState(() =>
    major ? toMajorInput(major) : EMPTY_MAJOR,
  );
  const [form, setForm] = useState(original);
  const [validationError, setValidationError] = useState("");
  const saveMajor = useSaveMajor();
  const error = validationError || saveMajor.error?.message;

  const setField = ({ target }) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const input = { ...form, name: form.name.trim() };
    const values = major ? getChanges(original, input) : input;

    if (!input.name) return setValidationError("Major name cannot be empty.");
    if (Object.keys(values).length === 0) {
      return setValidationError("Change at least one field before saving.");
    }
    setValidationError("");
    saveMajor.mutate(
      { id: major?.id, values },
      {
        onSuccess: () =>
          onSaved(`Major ${major ? "updated" : "created"} successfully.`),
      },
    );
  };

  return (
    <Card className="mb-6 p-5 sm:p-7">
      <UnsavedChangesGuard
        isDirty={hasChanges(original, form)}
        onDirtyChange={onDirtyChange}
      />
      <Heading as="h2" size="md" className="mb-5">
        {major ? "Edit major" : "Create a major"}
      </Heading>
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Major name"
          name="name"
          required
          autoFocus
          value={form.name}
          onChange={setField}
          className="sm:col-span-2"
        />
        <SelectField
          label="Program type"
          name="type"
          options={TYPE_OPTIONS}
          value={form.type}
          onChange={setField}
        />
        <TextAreaField
          label="Description"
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
          submitLabel={major ? "Save changes" : "Create major"}
          savingLabel="Saving…"
          isSaving={saveMajor.isPending}
          onCancel={onCancel}
        />
      </form>
    </Card>
  );
}

export default MajorForm;
