import { type ChangeEvent, useState } from "react";

/** Holds a form's values. Each control's `name` is the field it sets. */
export function useFormFields<Form extends object>(initialForm: Form) {
  const [form, setForm] = useState(initialForm);

  const setField = ({
    target,
  }: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  return { form, setForm, setField };
}
