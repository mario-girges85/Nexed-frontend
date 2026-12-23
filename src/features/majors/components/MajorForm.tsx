import { useState } from "react";
import {
  type RecordFormProps,
  useRecordForm,
} from "../../../shared/hooks/useRecordForm.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import { toOptions } from "../../../shared/lib/labels.ts";
import {
  SelectField,
  TextAreaField,
  TextField,
} from "../../../shared/ui/FormField.tsx";
import RecordForm from "../../../shared/ui/RecordForm.tsx";
import {
  type Major,
  type MajorInput,
  toMajorInput,
} from "../api/majorAdapter.ts";
import { useSaveMajor } from "../hooks/useMajors.ts";
import { MAJOR_TYPE_LABELS } from "../majorTypes.ts";

const EMPTY_MAJOR: MajorInput = {
  name: "",
  type: "mainstream",
  description: "",
};

interface MajorFormProps extends RecordFormProps {
  major: Major | null;
}

/** Edits `major`, or creates a new one when it is null. */
function MajorForm({ major, onSaved, ...frameProps }: MajorFormProps) {
  const [original] = useState(major);
  const state = useRecordForm({
    original,
    initialForm: original ? toMajorInput(original) : EMPTY_MAJOR,
    toInput: (form) => ({ ...form, name: form.name.trim() }),
    validate: ({ name }) => (name ? "" : t("Major name cannot be empty.")),
    mutation: useSaveMajor(),
    onSuccess: () =>
      onSaved(
        original
          ? t("Major updated successfully.")
          : t("Major created successfully."),
      ),
  });
  const { form, setField } = state;

  return (
    <RecordForm
      {...frameProps}
      state={state}
      title={original ? t("Edit major") : t("Create a major")}
      submitLabel={original ? t("Save changes") : t("Create major")}
    >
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
        options={toOptions(MAJOR_TYPE_LABELS)}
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
    </RecordForm>
  );
}

export default MajorForm;
