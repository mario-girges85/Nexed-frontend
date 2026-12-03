import { useState } from "react";
import { Button, Card, Typography } from "@material-tailwind/react";
import { Link, useNavigate } from "react-router-dom";
import { createUser } from "../../auth/api/authApi.js";

const initialForm = {
  name: "",
  email: "",
  password: "",
  national_id: "",
  phonenumber: "",
  role: "student",
};

const fields = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", minLength: 8, autoComplete: "new-password" },
  { name: "national_id", label: "National ID", pattern: "\\d{14}", maxLength: 14, inputMode: "numeric", hint: "Enter 14 digits." },
  { name: "phonenumber", label: "Phone number", pattern: "01\\d{9}", maxLength: 11, inputMode: "tel", hint: "Enter 11 digits starting with 01." },
];

function CreateUserPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSaving(true);
    try {
      await createUser(form);
      navigate("/users", { replace: true, state: { notice: "User created successfully." } });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-3xl">
        <Link to="/users" className="text-sm font-medium text-blue-600 hover:text-blue-700">← Back to users</Link>
        <Card className="mt-5 p-6 sm:p-8">
          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">User management</p>
            <Typography variant="h3" color="blue-gray" className="mt-2">Add a user</Typography>
            <Typography color="gray" className="mt-2 font-normal">Enter the required account details below.</Typography>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
            {fields.map(({ name, label, hint, ...inputProps }) => (
              <label key={name} className="text-sm font-medium text-slate-700">
                {label}
                <input
                  {...inputProps}
                  required
                  value={form[name]}
                  onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                {hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
              </label>
            ))}
            <label className="text-sm font-medium text-slate-700">
              Role
              <select
                value={form.role}
                onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="admin">Admin</option>
                <option value="staff">Staff</option>
                <option value="employee">Employee</option>
                <option value="student">Student</option>
              </select>
            </label>
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">{error}</p>}
            <div className="flex justify-end gap-3 pt-3 sm:col-span-2">
              <Button variant="outlined" onClick={() => navigate("/users")}>Cancel</Button>
              <Button type="submit" disabled={isSaving}>{isSaving ? "Creating…" : "Create user"}</Button>
            </div>
          </form>
        </Card>
      </section>
    </main>
  );
}

export default CreateUserPage;
