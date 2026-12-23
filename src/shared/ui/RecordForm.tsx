import type { ReactNode } from "react";
import type { useRecordForm } from "../hooks/useRecordForm.ts";
import { t } from "../i18n/i18n.ts";
import Alert from "./Alert.tsx";
import Card from "./Card.tsx";
import FormActions from "./FormActions.tsx";
import Heading from "./Heading.tsx";
import UnsavedChangesGuard from "./UnsavedChangesGuard.tsx";

interface RecordFormProps {
  /** The state from `useRecordForm`. */
  state: Pick<
    ReturnType<typeof useRecordForm>,
    "handleSubmit" | "isDirty" | "isSaving" | "error"
  >;
  title: string;
  submitLabel: string;
  onCancel: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
  children: ReactNode;
}

/** The frame around the fields of a form that creates or edits a record. */
function RecordForm({
  state,
  title,
  submitLabel,
  onCancel,
  onDirtyChange,
  children,
}: RecordFormProps) {
  return (
    <Card className="mb-6 p-5 sm:p-7">
      <UnsavedChangesGuard
        isDirty={state.isDirty}
        onDirtyChange={onDirtyChange}
      />
      <Heading as="h2" size="md" className="mb-5">
        {title}
      </Heading>
      <form onSubmit={state.handleSubmit} className="grid gap-4 sm:grid-cols-2">
        {children}
        {state.error && (
          <Alert tone="error" className="sm:col-span-2">
            {state.error}
          </Alert>
        )}
        <FormActions
          submitLabel={submitLabel}
          savingLabel={t("Saving…")}
          isSaving={state.isSaving}
          onCancel={onCancel}
        />
      </form>
    </Card>
  );
}

export default RecordForm;
