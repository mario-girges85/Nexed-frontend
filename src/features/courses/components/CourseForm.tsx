import { t } from "../../../shared/i18n/i18n.ts";
import type { Course } from "../api/courseAdapter.ts";
import type { ChangeEvent, SubmitEvent } from "react";
import { useState } from "react";
import { getChanges, hasChanges } from "../../../shared/lib/getChanges.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import FormActions from "../../../shared/ui/FormActions.tsx";
import { SelectField, TextField } from "../../../shared/ui/FormField.tsx";
import Card from "../../../shared/ui/Card.tsx";
import Heading from "../../../shared/ui/Heading.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import UnsavedChangesGuard from "../../../shared/ui/UnsavedChangesGuard.tsx";
import { toCourseInput } from "../api/courseAdapter.ts";
import { useCourseFormOptions } from "../hooks/useCourseFormOptions.ts";
import { useCourse, useSaveCourse } from "../hooks/useCourses.ts";
import { fromFormValues, toFormValues, validateCourse } from "./courseForm.ts";
import PrerequisitesField from "./PrerequisitesField.tsx";

interface CourseFormProps {
  course: Course | null;
  onSaved: (message: string) => void;
  onCancel: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
}

/** Edits `course`, or creates a new one when it is null. */
function CourseForm({
  course,
  onSaved,
  onCancel,
  onDirtyChange,
}: CourseFormProps) {
  // Compare with what the user started from, even if `course` is refetched.
  const [original] = useState(course);
  const [form, setForm] = useState(() => toFormValues(course));
  const [validationError, setValidationError] = useState("");
  const options = useCourseFormOptions(original);
  const saveCourse = useSaveCourse();
  // Compared as parsed values, so the order prerequisites are ticked in does not
  // count as a change.
  const isDirty = hasChanges(
    fromFormValues(toFormValues(original)),
    fromFormValues(form),
  );
  const error = validationError || saveCourse.error?.message;

  const setField = ({
    target,
  }: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const input = fromFormValues(form);
    const change = original
      ? { id: original.id, values: getChanges(toCourseInput(original), input) }
      : { values: input };

    const problem =
      validateCourse(input) ||
      (Object.keys(change.values).length === 0 &&
        t("Change at least one field before saving."));
    setValidationError(problem || "");
    if (problem) return;

    saveCourse.mutate(change, {
      onSuccess: () =>
        onSaved(
          original
            ? t("Course updated successfully.")
            : t("Course created successfully."),
        ),
    });
  };

  return (
    <Card className="mb-6 p-5 sm:p-7">
      <UnsavedChangesGuard isDirty={isDirty} onDirtyChange={onDirtyChange} />
      <Heading as="h2" size="md" className="mb-5">
        {original ? t("Edit course") : t("Create a course")}
      </Heading>
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        {options.hasFailed && (
          <Alert
            tone="warning"
            onRetry={options.retry}
            className="sm:col-span-2"
          >
            {t("Some majors, doctors or courses could not be loaded.")}
          </Alert>
        )}
        <TextField
          label={t("Course name")}
          name="name"
          required
          value={form.name}
          onChange={setField}
          className="sm:col-span-2"
        />
        <TextField
          label={t("Course code")}
          name="code"
          required
          value={form.code}
          onChange={setField}
        />
        <TextField
          label={t("Credit hours")}
          name="hours"
          type="number"
          min="0"
          required
          value={form.hours}
          onChange={setField}
        />
        <TextField
          label={t("Required hours")}
          name="requiredHours"
          type="number"
          min="0"
          required
          value={form.requiredHours}
          onChange={setField}
        />
        <SelectField
          label={t("Major")}
          name="majorId"
          required
          placeholder={t("Choose a major")}
          options={options.majorOptions}
          value={form.majorId}
          onChange={setField}
        />
        <SelectField
          label={t("Doctor")}
          name="doctorId"
          isOptional
          placeholder={t("Unassigned")}
          options={options.doctorOptions}
          value={form.doctorId}
          onChange={setField}
        />
        <PrerequisitesField
          options={options.prerequisiteOptions}
          status={options.prerequisitesStatus}
          selectedIds={form.prerequisiteIds}
          onChange={(prerequisiteIds) =>
            setForm((current) => ({ ...current, prerequisiteIds }))
          }
        />
        {error && (
          <Alert tone="error" className="sm:col-span-2">
            {error}
          </Alert>
        )}
        <FormActions
          submitLabel={original ? t("Save changes") : t("Create course")}
          savingLabel={t("Saving…")}
          isSaving={saveCourse.isPending}
          onCancel={onCancel}
        />
      </form>
    </Card>
  );
}

interface EditCourseFormProps extends Omit<CourseFormProps, "course"> {
  courseId: number;
}

/** Loads the full course first, because list entries may omit fields. */
export function EditCourseForm({
  courseId,
  ...formProps
}: EditCourseFormProps) {
  const courseQuery = useCourse(courseId);
  return (
    <div className="mb-6">
      <QueryBoundary query={courseQuery} loadingLabel={t("Loading course…")}>
        {(course) => <CourseForm course={course} {...formProps} />}
      </QueryBoundary>
    </div>
  );
}

export default CourseForm;
