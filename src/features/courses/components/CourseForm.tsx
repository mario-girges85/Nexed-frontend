import { useState } from "react";
import {
  type RecordFormProps,
  useRecordForm,
} from "../../../shared/hooks/useRecordForm.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import { SelectField, TextField } from "../../../shared/ui/FormField.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import RecordForm from "../../../shared/ui/RecordForm.tsx";
import type { Course } from "../api/courseAdapter.ts";
import { COURSE_LABELS, NO_DOCTOR_LABEL } from "../courseLabels.ts";
import { useCourseFormOptions } from "../hooks/useCourseFormOptions.ts";
import { useCourse, useSaveCourse } from "../hooks/useCourses.ts";
import { fromFormValues, toFormValues, validateCourse } from "./courseForm.ts";
import PrerequisitesField from "./PrerequisitesField.tsx";

interface CourseFormProps extends RecordFormProps {
  course: Course | null;
}

/** Edits `course`, or creates a new one when it is null. */
function CourseForm({ course, onSaved, ...frameProps }: CourseFormProps) {
  const [original] = useState(course);
  const options = useCourseFormOptions(original);
  const state = useRecordForm({
    original,
    initialForm: toFormValues(original),
    toInput: fromFormValues,
    validate: validateCourse,
    // As parsed values, so the order prerequisites are ticked in does not
    // count as a change.
    toComparable: fromFormValues,
    mutation: useSaveCourse(),
    onSuccess: () =>
      onSaved(
        original
          ? t("Course updated successfully.")
          : t("Course created successfully."),
      ),
  });
  const { form, setForm, setField } = state;

  return (
    <RecordForm
      {...frameProps}
      state={state}
      title={original ? t("Edit course") : t("Create a course")}
      submitLabel={original ? t("Save changes") : t("Create course")}
    >
      {options.hasFailed && (
        <Alert tone="warning" onRetry={options.retry} className="sm:col-span-2">
          {t("Some majors, doctors or courses could not be loaded.")}
        </Alert>
      )}
      <TextField
        label={COURSE_LABELS.name}
        name="name"
        required
        value={form.name}
        onChange={setField}
        className="sm:col-span-2"
      />
      <TextField
        label={COURSE_LABELS.code}
        name="code"
        required
        value={form.code}
        onChange={setField}
      />
      {(["hours", "requiredHours"] as const).map((name) => (
        <TextField
          key={name}
          label={COURSE_LABELS[name]}
          name={name}
          type="number"
          min="0"
          required
          value={form[name]}
          onChange={setField}
        />
      ))}
      <SelectField
        label={COURSE_LABELS.major}
        name="majorId"
        required
        placeholder={t("Choose a major")}
        options={options.majorOptions}
        value={form.majorId}
        onChange={setField}
      />
      <SelectField
        label={COURSE_LABELS.doctor}
        name="doctorId"
        isOptional
        placeholder={NO_DOCTOR_LABEL}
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
    </RecordForm>
  );
}

interface EditCourseFormProps extends RecordFormProps {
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
