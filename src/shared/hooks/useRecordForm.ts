import type { UseMutationResult } from "@tanstack/react-query";
import { type SubmitEvent, useState } from "react";
import { t } from "../i18n/i18n.ts";
import { getChanges, hasChanges } from "../lib/getChanges.ts";
import type { RecordChange } from "../lib/recordChange.ts";
import { useFormFields } from "./useFormFields.ts";

/** What every form that creates or edits a record gets from its page. */
export interface RecordFormProps {
  onSaved: (message: string) => void;
  onCancel: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
}

interface RecordFormOptions<Form, Input> {
  /** The record being edited, or null for a new one. */
  original: (Input & { id: number }) | null;
  initialForm: Form;
  toInput: (form: Form) => Input;
  /** Explains what is wrong, or returns an empty string. */
  validate: (input: Input) => string;
  /** What to compare when looking for unsaved changes. */
  toComparable?: (form: Form) => object;
  mutation: UseMutationResult<void, Error, RecordChange<Input>>;
  onSuccess: () => void;
}

/** Creates a record, or sends only the changed fields of an existing one. */
export function useRecordForm<Form extends object, Input extends object>({
  original,
  initialForm,
  toInput,
  validate,
  toComparable = (form) => form,
  mutation,
  onSuccess,
}: RecordFormOptions<Form, Input>) {
  // Compare with what the user started from, even if the record is refetched.
  const [startingForm] = useState(initialForm);
  const { form, setForm, setField } = useFormFields(startingForm);
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const input = toInput(form);
    const change: RecordChange<Input> = original
      ? { id: original.id, values: getChanges<Input>(original, input) }
      : { values: input };

    const problem =
      validate(input) ||
      (Object.keys(change.values).length === 0
        ? t("Change at least one field before saving.")
        : "");
    setValidationError(problem);
    if (!problem) mutation.mutate(change, { onSuccess });
  };

  return {
    form,
    setForm,
    setField,
    handleSubmit,
    isDirty: hasChanges(toComparable(startingForm), toComparable(form)),
    isSaving: mutation.isPending,
    error: validationError || mutation.error?.message,
  };
}
