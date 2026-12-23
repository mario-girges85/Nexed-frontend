import {
  type ChangeEvent,
  type ComponentProps,
  type SubmitEvent,
  useState,
} from "react";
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

const FIELDS: (ComponentProps<typeof TextField> & { name: keyof NewUser })[] = [
  { name: "name", label: "Full name", autoComplete: "off" },
  { name: "email", label: "Email", type: "email", autoComplete: "off" },
  {
    name: "password",
    label: "Password",
    type: "password",
    minLength: 8,
    autoComplete: "new-password",
  },
  {
    name: "nationalId",
    label: "National ID",
    pattern: "\\d{14}",
    maxLength: 14,
    inputMode: "numeric",
    hint: "Enter 14 digits.",
  },
  {
    name: "phone",
    label: "Phone number",
    pattern: "01\\d{9}",
    maxLength: 11,
    inputMode: "tel",
    hint: "Enter 11 digits starting with 01.",
  },
];

const ROLE_OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "staff", label: "Staff" },
  { value: "employee", label: "Employee" },
  { value: "student", label: "Student" },
];

const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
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
  const [form, setForm] = useState(EMPTY_USER);
  const createUser = useCreateUser();

  const setField = ({
    target,
  }: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    createUser.mutate(form);
  };

  // Rendered instead of the form, so its unsaved-changes guard is gone.
  if (createUser.isSuccess) {
    return (
      <Navigate
        to="/users"
        replace
        state={{ notice: "User created successfully." }}
      />
    );
  }

  return (
    <Page title="Add a user" width="narrow">
      <UnsavedChangesGuard isDirty={hasChanges(EMPTY_USER, form)} />
      <BackLink to="/users">Back to users</BackLink>
      <Card className="p-6 sm:p-8">
        <Page.Header
          eyebrow="User management"
          title="Add a user"
          description="Enter the required account details below."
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
            label="Role"
            name="role"
            options={ROLE_OPTIONS}
            value={form.role}
            onChange={setField}
          />
          <SelectField
            label="Gender"
            name="gender"
            isOptional
            placeholder="Not specified"
            options={GENDER_OPTIONS}
            value={form.gender}
            onChange={setField}
          />
          <TextField
            label="Birth date"
            name="birthDate"
            type="date"
            isOptional
            min="1900-01-01"
            max={getToday()}
            value={form.birthDate}
            onChange={setField}
          />
          <TextField
            label="Address"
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
            submitLabel="Create user"
            savingLabel="Creating…"
            isSaving={createUser.isPending}
            onCancel={() => navigate("/users")}
          />
        </form>
      </Card>
    </Page>
  );
}

export default CreateUserPage;
