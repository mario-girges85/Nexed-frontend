import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { AcademicCapIcon, MagnifyingGlassIcon, PencilSquareIcon, PlusIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Button, Card, Chip, Input, Typography } from "@material-tailwind/react";
import { Link } from "react-router-dom";
import { createMajor, deleteMajor, getAllMajors, updateMajor } from "../../auth/api/authApi.js";
import { getAuthState, subscribeToAccessToken } from "../../auth/authToken.js";

const emptyForm = { name: "", type: "mainstream", describtion: "" };

function MajorForm({ initialValue, isSaving, error, onCancel, onSubmit }) {
  const [form, setForm] = useState(() => initialValue || emptyForm);
  const setField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  return (
    <form onSubmit={(event) => { event.preventDefault(); onSubmit(form); }} className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-medium text-slate-700 sm:col-span-2">
        Major name
        <input required minLength={1} name="name" value={form.name} onChange={setField} autoFocus className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Program type
        <select name="type" value={form.type} onChange={setField} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
          <option value="mainstream">Mainstream</option>
          <option value="credit">Credit</option>
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700 sm:col-span-2">
        Description <span className="font-normal text-slate-400">(optional)</span>
        <textarea name="describtion" rows={3} value={form.describtion || ""} onChange={setField} className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
      </label>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">{error}</p>}
      <div className="flex justify-end gap-2 sm:col-span-2">
        <Button type="button" variant="text" onClick={onCancel} disabled={isSaving}>Cancel</Button>
        <Button type="submit" disabled={isSaving}>{isSaving ? "Saving…" : initialValue ? "Save changes" : "Create major"}</Button>
      </div>
    </form>
  );
}

function MajorsPage() {
  const authState = useSyncExternalStore(subscribeToAccessToken, getAuthState, getAuthState);
  const [majorRequest, setMajorRequest] = useState(null);
  const [search, setSearch] = useState("");
  const [formMajor, setFormMajor] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [pageNotice, setPageNotice] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const requestKey = authState.accessToken;

  const loadMajors = useCallback(async () => {
    if (!authState.isReady || !authState.accessToken) return;
    const token = authState.accessToken;
    try {
      const majors = await getAllMajors();
      setMajorRequest({ token, majors });
    } catch (error) {
      setMajorRequest({ token, error: error.message });
    }
  }, [authState.accessToken, authState.isReady]);

  useEffect(() => { loadMajors(); }, [loadMajors]);

  const majors = majorRequest?.token === requestKey ? majorRequest.majors || [] : [];
  const error = majorRequest?.token === requestKey ? majorRequest.error : "";
  const isLoading = !authState.isReady || (Boolean(authState.accessToken) && majorRequest?.token !== requestKey);
  const filteredMajors = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return majors;
    return majors.filter((major) => [major.name, major.type, major.describtion, String(major.id)].filter(Boolean).some((value) => String(value).toLowerCase().includes(query)));
  }, [majors, search]);

  const closeForm = () => { setIsCreating(false); setFormMajor(null); setFormError(""); };
  const saveMajor = async (form) => {
    setIsSaving(true);
    setFormError("");
    try {
      if (formMajor) {
        // The edit form starts from the full API record, which also contains `id`.
        // PATCH accepts only name, type, and describtion, and requires at least one.
        const updates = Object.fromEntries(
          ["name", "type", "describtion"]
            .filter((field) => form[field] !== (formMajor[field] ?? ""))
            .map((field) => [field, field === "name" ? form[field].trim() : form[field]]),
        );
        if (Object.keys(updates).length === 0) {
          setFormError("Change at least one field before saving.");
          return;
        }
        if (updates.name !== undefined && !updates.name) {
          setFormError("Major name cannot be empty.");
          return;
        }
        await updateMajor(formMajor.id, updates);
        setPageNotice("Major updated successfully.");
      } else {
        await createMajor(form);
        setPageNotice("Major created successfully.");
      }
      closeForm();
      await loadMajors();
    } catch (saveError) {
      setFormError(saveError.message);
    } finally {
      setIsSaving(false);
    }
  };

  const removeMajor = async (major) => {
    if (!window.confirm(`Delete ${major.name}? This action cannot be undone.`)) return;
    setDeletingId(major.id);
    setDeleteError("");
    setPageNotice("");
    try {
      await deleteMajor(major.id);
      setPageNotice(`${major.name} deleted successfully.`);
      await loadMajors();
    } catch (requestError) {
      setDeleteError(requestError.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">Initialization</p>
            <Typography variant="h3" color="blue-gray" className="mt-2">Majors</Typography>
            <Typography color="gray" className="mt-2 font-normal">Manage academic majors and their program types.</Typography>
          </div>
          <Button onClick={() => { setFormMajor(null); setFormError(""); setIsCreating(true); }} className="flex items-center justify-center gap-2">
            <PlusIcon className="h-4 w-4" /> Add major
          </Button>
        </div>

        {(pageNotice || deleteError) && <div role={deleteError ? "alert" : "status"} className={`mb-4 rounded-xl border px-4 py-3 text-sm ${deleteError ? "border-red-200 bg-red-50 text-red-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}>{deleteError || pageNotice}</div>}

        {(isCreating || formMajor) && (
          <Card className="mb-6 p-5 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <Typography variant="h5" color="blue-gray">{formMajor ? "Edit major" : "Create a major"}</Typography>
                <Typography color="gray" className="mt-1 text-sm font-normal">Add the major details below.</Typography>
              </div>
              <button type="button" aria-label="Close form" onClick={closeForm} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><XMarkIcon className="h-5 w-5" /></button>
            </div>
            <MajorForm key={formMajor?.id || "new"} initialValue={formMajor} isSaving={isSaving} error={formError} onCancel={closeForm} onSubmit={saveMajor} />
          </Card>
        )}

        {isLoading ? (
          <div role="status" className="rounded-2xl bg-white p-6 text-slate-600 shadow-sm">Loading majors…</div>
        ) : !authState.accessToken ? (
          <Card className="p-6"><Typography color="blue-gray">Log in with an administrator or employee account to manage majors.</Typography><Link to="/login" className="mt-3 inline-block font-medium text-blue-600 hover:text-blue-700">Go to log in</Link></Card>
        ) : error ? (
          <div role="alert" className="rounded-2xl border border-red-100 bg-white p-6 text-red-700 shadow-sm">{error}</div>
        ) : (
          <Card className="w-full">
            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div><Typography variant="h5" color="blue-gray">All majors</Typography><Typography color="gray" className="mt-1 text-sm font-normal">{majors.length} {majors.length === 1 ? "major" : "majors"}</Typography></div>
              <div className="w-full sm:w-72"><Input label="Search majors" value={search} onChange={(event) => setSearch(event.target.value)} icon={<MagnifyingGlassIcon className="h-5 w-5" />} /></div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] table-auto text-left">
                <thead><tr className="border-y border-blue-gray-100 bg-blue-gray-50/50"><th className="p-4"><Typography variant="small" color="blue-gray" className="font-medium">Major</Typography></th><th className="p-4"><Typography variant="small" color="blue-gray" className="font-medium">Program type</Typography></th><th className="p-4"><Typography variant="small" color="blue-gray" className="font-medium">ID</Typography></th><th className="p-4 text-right"><Typography variant="small" color="blue-gray" className="font-medium">Actions</Typography></th></tr></thead>
                <tbody>
                  {filteredMajors.map((major, index) => {
                    const cell = `p-4 ${index < filteredMajors.length - 1 ? "border-b border-blue-gray-50" : ""}`;
                    return <tr key={major.id}>
                      <td className={cell}><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700"><AcademicCapIcon className="h-5 w-5" /></span><div className="min-w-0"><Typography variant="small" color="blue-gray" className="font-medium">{major.name}</Typography><Typography variant="small" color="gray" className="mt-1 max-w-xl whitespace-normal font-normal">{major.describtion || "No description"}</Typography></div></div></td>
                      <td className={cell}><Chip variant="ghost" size="sm" value={major.type || "Unknown"} color={major.type === "credit" ? "purple" : "blue"} className="w-max capitalize" /></td>
                      <td className={cell}><Typography variant="small" color="blue-gray" className="font-normal">#{major.id}</Typography></td>
                      <td className={`${cell} text-right`}><div className="flex justify-end gap-1"><Button variant="text" size="sm" aria-label={`Edit ${major.name}`} onClick={() => { setFormMajor(major); setIsCreating(false); setFormError(""); setPageNotice(""); }} className="flex items-center gap-1 px-2"><PencilSquareIcon className="h-4 w-4" /><span className="hidden sm:inline">Edit</span></Button><Button variant="text" color="red" size="sm" disabled={deletingId === major.id} aria-label={`Delete ${major.name}`} onClick={() => removeMajor(major)} className="flex items-center gap-1 px-2"><TrashIcon className="h-4 w-4" /><span className="hidden sm:inline">{deletingId === major.id ? "Deleting…" : "Delete"}</span></Button></div></td>
                    </tr>;
                  })}
                  {filteredMajors.length === 0 && <tr><td colSpan={4} className="p-10 text-center text-sm text-blue-gray-500">{majors.length ? "No majors match your search." : "No majors have been added yet."}</td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </section>
    </main>
  );
}

export default MajorsPage;
