import { useFormFields } from "../../../shared/hooks/useFormFields.ts";
import { GENDER_LABELS } from "../genders.ts";
import { ROLE_LABELS } from "../../auth/permissions.ts";
import { toOptions } from "../../../shared/lib/labels.ts";
import { PATHS } from "../../../shared/paths.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import type { ComponentProps, SubmitEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { hasChanges } from "../../../shared/lib/getChanges.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import BackLink from "../../../shared/ui/BackLink.tsx";
import FormActions from "../../../shared/ui/FormActions.tsx";
import { SelectField, TextField } from "../../../shared/ui/FormField.tsx";
import Card from "../../../shared/ui/Card.tsx";
import Page from "../../../shared/ui/Page.tsx";
import UnsavedChangesGuard from "../../../shared/ui/UnsavedChangesGuard.tsx";
import type { NewUser } from "../api/userAdapter.ts";
import { useCreateUser } from "../hooks/useUsers.ts";

const EMPTY_USER: NewUser = {
  name: "",
  email: "",
  password: "",
  nationalId: "",
  phone: "",
  role: "student",
  gender: "",
  birthDate: "",
  address: "",
};

const NATIONAL_ID_LENGTH = 14;
const PHONE_LENGTH = 11;
const PHONE_PREFIX = "01";
const TITLE = t("Add a user");

const FIELDS: (ComponentProps<typeof TextField> & { name: keyof NewUser })[] = [
  { name: "name", label: t("Full name"), autoComplete: "off" },
  { name: "email", label: t("Email"), type: "email", autoComplete: "off" },
  {
    name: "password",
    label: t("Password"),
    type: "password",
    minLength: 8,
    autoComplete: "new-password",
  },
  {
    name: "nationalId",
    label: t("National ID"),
    pattern: `\\d{${NATIONAL_ID_LENGTH}}`,
    maxLength: NATIONAL_ID_LENGTH,
    inputMode: "numeric",
    hint: t("Enter {length} digits.", { length: NATIONAL_ID_LENGTH }),
  },
  {
    name: "phone",
    label: t("Phone number"),
    pattern: `${PHONE_PREFIX}\\d{${PHONE_LENGTH - PHONE_PREFIX.length}}`,
    maxLength: PHONE_LENGTH,
    inputMode: "tel",
    hint: t("Enter {length} digits starting with {prefix}.", {
      length: PHONE_LENGTH,
      prefix: PHONE_PREFIX,
    }),
  },
];

/** Today in the user's time zone, as `YYYY-MM-DD`. */
function getToday() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

function CreateUserPage() {
  const navigate = useNavigate();
  const { form, setField } = useFormFields(EMPTY_USER);
  const createUser = useCreateUser();

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    createUser.mutate(form);
  };

  // Rendered instead of the form, so its unsaved-changes guard is gone.
  if (createUser.isSuccess) {
    return (
      <Navigate
        to={PATHS.users}
        replace
        state={{ notice: t("User created successfully.") }}
      />
    );
  }

  return (
    <Page title={TITLE} width="narrow">
      <UnsavedChangesGuard isDirty={hasChanges(EMPTY_USER, form)} />
      <BackLink to={PATHS.users}>{t("Back to users")}</BackLink>
      <Card className="p-6 sm:p-8">
        <Page.Header
          eyebrow={t("User management")}
          title={TITLE}
          description={t("Enter the required account details below.")}
        />
        <form
          onSubmit={handleSubmit}
          className="grid gap-x-5 gap-y-4 sm:grid-cols-2"
        >
          {FIELDS.map((field) => (
            <TextField
              key={field.name}
              {...field}
              required
              value={form[field.name]}
              onChange={setField}
            />
          ))}
          <SelectField
            label={t("Role")}
            name="role"
            options={toOptions(ROLE_LABELS)}
            value={form.role}
            onChange={setField}
          />
          <SelectField
            label={t("Gender")}
            name="gender"
            isOptional
            placeholder={t("Not specified")}
            options={toOptions(GENDER_LABELS)}
            value={form.gender}
            onChange={setField}
          />
          <TextField
            label={t("Birth date")}
            name="birthDate"
            type="date"
            isOptional
            min="1900-01-01"
            max={getToday()}
            value={form.birthDate}
            onChange={setField}
          />
          <TextField
            label={t("Address")}
            name="address"
            isOptional
            autoComplete="off"
            value={form.address}
            onChange={setField}
            className="sm:col-span-2"
          />
          {createUser.isError && (
            <Alert tone="error" className="sm:col-span-2">
              {createUser.error.message}
            </Alert>
          )}
          <FormActions
            submitLabel={t("Create user")}
            savingLabel={t("Creating…")}
            isSaving={createUser.isPending}
            onCancel={() => navigate(PATHS.users)}
          />
        </form>
      </Card>
    </Page>
  );
}

export default CreateUserPage;
