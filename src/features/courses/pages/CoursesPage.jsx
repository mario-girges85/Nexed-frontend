import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AcademicCapIcon, ArrowLeftIcon, ClockIcon, PencilSquareIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Button, Card, Typography } from "@material-tailwind/react";
import { Link, useParams } from "react-router-dom";
import { createCourse, deleteCourse, getAllCourses, getAllDoctors, getAllMajors, getCourse, updateCourse } from "../../auth/api/authApi.js";
import { getAuthState, subscribeToAccessToken } from "../../auth/authToken.js";

const blankCourse = { name: "", course_code: "", hours: "", hours_required: "", majorId: "", doctorId: "", prerequisiteIds: [] };

function CourseForm({ initialValue, courses, majors, doctors, onCancel, onSubmit, error, saving }) {
  const [form, setForm] = useState(() => initialValue ? {
    name: initialValue.name || "", course_code: initialValue.course_code || "", hours: String(initialValue.hours ?? ""),
    hours_required: String(initialValue.hours_required ?? ""), majorId: String(initialValue.majorId ?? initialValue.major?.id ?? ""),
    doctorId: String(initialValue.doctorId ?? initialValue.doctor?.id ?? ""),
    prerequisiteIds: (initialValue.prerequisites || []).map(({ id }) => String(id)),
  } : blankCourse);
  const change = (event) => setForm((value) => ({ ...value, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const value = { name: form.name.trim(), course_code: form.course_code.trim(), hours: Number(form.hours), hours_required: Number(form.hours_required), majorId: Number(form.majorId), doctorId: form.doctorId ? Number(form.doctorId) : null, prerequisiteIds: form.prerequisiteIds.map(Number) };
    onSubmit(value);
  };
  return (
    <Card className="mb-6 p-5 sm:p-7">
      <Typography variant="h5" color="blue-gray" className="mb-5">{initialValue ? "Edit course" : "Create a course"}</Typography>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">Course name<input required name="name" value={form.name} onChange={change} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-500" /></label>
        <label className="text-sm font-medium text-slate-700">Course code<input required name="course_code" value={form.course_code} onChange={change} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-500" /></label>
        <label className="text-sm font-medium text-slate-700">Credit hours<input required min="0" type="number" name="hours" value={form.hours} onChange={change} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-500" /></label>
        <label className="text-sm font-medium text-slate-700">Required hours<input required min="0" type="number" name="hours_required" value={form.hours_required} onChange={change} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-blue-500" /></label>
        <label className="text-sm font-medium text-slate-700">Major<select required name="majorId" value={form.majorId} onChange={change} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal"><option value="">Choose a major</option>{majors.map((major) => <option key={major.id} value={major.id}>{major.name}</option>)}</select></label>
        <label className="text-sm font-medium text-slate-700">Doctor (optional)<select name="doctorId" value={form.doctorId} onChange={change} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal"><option value="">Unassigned</option>{doctors.map((doctor) => <option key={doctor.id} value={doctor.id}>{doctor.name || doctor.fullName || doctor.email} (#{doctor.id})</option>)}</select></label>
        <fieldset className="text-sm font-medium text-slate-700">
          <legend>Prerequisites <span className="font-normal text-slate-400">(optional, select any courses)</span></legend>
          <div className="mt-1.5 max-h-48 space-y-1 overflow-y-auto rounded-lg border border-slate-300 bg-white p-2">
            {courses.filter((course) => String(course.id) !== String(initialValue?.id)).length ? courses.filter((course) => String(course.id) !== String(initialValue?.id)).map((course) => {
              const id = String(course.id);
              const checked = form.prerequisiteIds.includes(id);
              return <label key={course.id} className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 font-normal hover:bg-blue-50">
                <input type="checkbox" checked={checked} onChange={() => setForm((value) => ({ ...value, prerequisiteIds: checked ? value.prerequisiteIds.filter((selectedId) => selectedId !== id) : [...value.prerequisiteIds, id] }))} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                <span className="text-slate-800">{course.name}</span><span className="ml-auto text-xs text-slate-400">#{course.id}</span>
              </label>;
            }) : <p className="px-2 py-3 font-normal text-slate-500">No other courses are available yet.</p>}
          </div>
        </fieldset>
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">{error}</p>}
        <div className="flex justify-end gap-2 sm:col-span-2"><Button type="button" variant="text" onClick={onCancel} disabled={saving}>Cancel</Button><Button type="submit" disabled={saving}>{saving ? "Saving…" : initialValue ? "Save changes" : "Create course"}</Button></div>
      </form>
    </Card>
  );
}

function CoursesPage() {
  const { courseId } = useParams();
  const authState = useSyncExternalStore(subscribeToAccessToken, getAuthState, getAuthState);
  const [request, setRequest] = useState(null);
  const [majors, setMajors] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [courseOptions, setCourseOptions] = useState([]);
  const [formCourse, setFormCourse] = useState(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [deleting, setDeleting] = useState(false);
  const token = authState.accessToken;

  const load = useCallback(async () => {
    if (!authState.isReady || !token) return;
    try {
      const data = courseId ? await getCourse(courseId) : await getAllCourses();
      setRequest({ token, data });
    } catch (error) { setRequest({ token, error: error.message }); }
  }, [authState.isReady, token, courseId]);

  useEffect(() => { Promise.resolve().then(load); }, [load]);
  useEffect(() => {
    if (!authState.isReady || !token) return;
    getAllMajors().then(setMajors).catch(() => setMajors([]));
    getAllDoctors().then(setDoctors).catch(() => setDoctors([]));
    getAllCourses().then(setCourseOptions).catch(() => setCourseOptions([]));
  }, [authState.isReady, token]);

  const current = request?.token === token ? request : null;
  const closeForm = () => { setCreating(false); setFormCourse(null); setFormError(""); };
  const save = async (form) => {
    setSaving(true); setFormError("");
    try {
      if (formCourse) {
        const original = formCourse;
        const currentPrerequisites = (original.prerequisites || []).map(({ id }) => Number(id)).sort((a, b) => a - b);
        const nextPrerequisites = [...form.prerequisiteIds].sort((a, b) => a - b);
        const changes = Object.fromEntries(Object.entries({ name: form.name, course_code: form.course_code, hours: form.hours, hours_required: form.hours_required, majorId: form.majorId, doctorId: form.doctorId, prerequisiteIds: nextPrerequisites })
          .filter(([key, value]) => key === "prerequisiteIds" ? JSON.stringify(value) !== JSON.stringify(currentPrerequisites) : value !== (key === "majorId" ? Number(original.majorId ?? original.major?.id) : key === "doctorId" ? (original.doctorId ?? original.doctor?.id ?? null) : original[key])));
        if (!Object.keys(changes).length) { setFormError("Change at least one field before saving."); return; }
        await updateCourse(original.id, changes);
      } else {
        await createCourse(form);
      }
      window.location.reload();
    } catch (error) { setFormError(error.message); }
    finally { setSaving(false); }
  };

  const remove = async (course) => {
    if (!window.confirm(`Delete ${course.name}? This action cannot be undone.`)) return;
    setDeleting(true); setNotice("");
    try {
      await deleteCourse(course.id);
      window.location.reload();
    } catch (error) { setNotice(error.message); }
    finally { setDeleting(false); }
  };

  const beginEdit = (course) => { setFormCourse(course); setCreating(false); setFormError(""); setNotice(""); };
  const title = courseId ? "Course details" : "Courses";

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8"><section className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">Initialization</p><Typography variant="h3" color="blue-gray" className="mt-2">{title}</Typography><Typography color="gray" className="mt-2 font-normal">{courseId ? "Course information, credit hours, and prerequisites." : "Browse and manage courses across academic majors."}</Typography></div>
        {!courseId && token && <Button onClick={() => { setCreating(true); setFormCourse(null); setFormError(""); }} className="flex items-center justify-center gap-2"><PlusIcon className="h-4 w-4" /> Add course</Button>}
      </div>
      {notice && <div role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</div>}
      {(creating || formCourse) && <CourseForm key={formCourse?.id || "new"} initialValue={formCourse} courses={courseOptions} majors={majors} doctors={doctors} onCancel={closeForm} onSubmit={save} error={formError} saving={saving} />}
      {!authState.isReady || (token && !current) ? <div role="status" className="rounded-2xl bg-white p-6 text-slate-600 shadow-sm">Loading {courseId ? "course" : "courses"}…</div>
        : !token ? <Card className="p-6"><Typography color="blue-gray">Log in to view courses.</Typography><Link to="/login" className="mt-3 inline-block font-medium text-blue-600">Go to log in</Link></Card>
          : current?.error ? <div role="alert" className="rounded-2xl border border-red-100 bg-white p-6 text-red-700 shadow-sm">{current.error}</div>
            : courseId ? <><Link to="/courses" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-blue-700"><ArrowLeftIcon className="h-4 w-4" /> All courses</Link><CourseDetails course={current.data} onEdit={() => beginEdit(current.data)} onDelete={() => remove(current.data)} deleting={deleting} /></>
              : current?.data?.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{current.data.map((course) => <Card key={course.id} className="h-full border border-slate-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><Link to={`/courses/${course.id}`} className="group block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"><div className="mb-5 flex items-start justify-between gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><AcademicCapIcon className="h-6 w-6" /></span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">#{course.id}</span></div><Typography variant="h5" color="blue-gray" className="group-hover:text-blue-700">{course.name}</Typography><Typography color="gray" className="mt-2 min-h-6 text-sm font-normal">{course.major?.name || "Academic course"}</Typography><div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600"><ClockIcon className="h-4 w-4 text-blue-600" />{course.hours ?? 0} credit hours<span className="ml-auto font-medium text-blue-700">Details →</span></div></Link><div className="mt-4 flex gap-2 border-t border-slate-100 pt-3"><Button variant="text" size="sm" onClick={() => beginEdit(course)} className="flex items-center gap-1"><PencilSquareIcon className="h-4 w-4" /> Edit</Button><Button variant="text" color="red" size="sm" onClick={() => remove(course)} disabled={deleting} className="flex items-center gap-1"><TrashIcon className="h-4 w-4" /> Delete</Button></div></Card>)}</div>
                : <Card className="p-8 text-center"><Typography color="blue-gray">No courses have been added yet.</Typography></Card>}
    </section></main>
  );
}

function CourseDetails({ course, onEdit, onDelete, deleting }) {
  return <Card className="max-w-3xl p-6 sm:p-8"><div className="flex items-start gap-4"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700"><AcademicCapIcon className="h-7 w-7" /></span><div><Typography variant="h4" color="blue-gray">{course.name}</Typography><Typography color="gray" className="mt-1 font-normal">Course #{course.id}</Typography></div></div><dl className="mt-8 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2"><div><dt className="text-sm text-slate-500">Major</dt><dd className="mt-1 font-medium text-slate-900">{course.major?.name || "—"}</dd></div><div><dt className="text-sm text-slate-500">Credit hours</dt><dd className="mt-1 font-medium text-slate-900">{course.hours ?? "—"}</dd></div><div><dt className="text-sm text-slate-500">Required hours</dt><dd className="mt-1 font-medium text-slate-900">{course.hours_required ?? "—"}</dd></div><div><dt className="text-sm text-slate-500">Prerequisites</dt><dd className="mt-1 font-medium text-slate-900">{course.prerequisites?.length ? course.prerequisites.map(({ name }) => name).join(", ") : "None"}</dd></div></dl><div className="mt-7 flex gap-2 border-t border-slate-100 pt-4"><Button onClick={onEdit} className="flex items-center gap-2"><PencilSquareIcon className="h-4 w-4" /> Edit course</Button><Button variant="outlined" color="red" onClick={onDelete} disabled={deleting} className="flex items-center gap-2"><TrashIcon className="h-4 w-4" /> {deleting ? "Deleting…" : "Delete course"}</Button></div></Card>;
}

export default CoursesPage;
