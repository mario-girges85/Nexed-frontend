import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@material-tailwind/react";
import { AcademicCapIcon, ClockIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../../auth/api/authApi.js";
import {
  getAuthState,
  subscribeToAccessToken,
} from "../../auth/authToken.js";

function HomePage() {
  const [userRequest, setUserRequest] = useState(null);
  const authState = useSyncExternalStore(
    subscribeToAccessToken,
    getAuthState,
    getAuthState,
  );

  useEffect(() => {
    if (!authState.isReady || !authState.accessToken) return undefined;

    const requestToken = authState.accessToken;
    let isActive = true;

    getCurrentUser()
      .then((userData) => {
        if (isActive) setUserRequest({ token: requestToken, user: userData });
      })
      .catch((requestError) => {
        if (isActive) {
          setUserRequest({ token: requestToken, error: requestError.message });
        }
      });

    return () => {
      isActive = false;
    };
  }, [authState.accessToken, authState.isReady]);

  const hasAccessToken = Boolean(authState.accessToken);
  const hasCurrentUserResult = userRequest?.token === authState.accessToken;
  const isLoading = !authState.isReady || (hasAccessToken && !hasCurrentUserResult);
  const user = hasCurrentUserResult ? userRequest.user : null;
  const error = hasCurrentUserResult ? userRequest.error : "";

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {!authState.isReady || isLoading ? (
          <div role="status" className="rounded-3xl bg-white p-8 text-slate-600 shadow-sm">
            Loading your account…
          </div>
        ) : !authState.accessToken ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Nexed Edu
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">
              Welcome to your learning space
            </h1>
            <p className="mt-3 text-slate-600">Log in to see your account details.</p>
          </section>
        ) : error ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Nexed Edu
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">
              Welcome to your learning space
            </h1>
            <p role="status" className="mt-3 text-slate-600">
              {error}
            </p>
            <Link to="/login" className="mt-6 inline-block">
              <Button color="blue" className="normal-case">Log in</Button>
            </Link>
          </section>
        ) : (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Your account
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold text-slate-900">
                  Welcome, {user.name}
                </h1>
                <p className="mt-2 text-slate-600">Your Nexed Edu profile details.</p>
              </div>
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium capitalize text-blue-700">
                {user.role}
              </span>
            </div>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-5">
                <dt className="text-sm font-medium text-slate-500">Full name</dt>
                <dd className="mt-1 font-medium text-slate-900">{user.name}</dd>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <dt className="text-sm font-medium text-slate-500">Email</dt>
                <dd className="mt-1 break-all font-medium text-slate-900">{user.email}</dd>
              </div>
              {user.phonenumber && (
                <div className="rounded-2xl bg-slate-50 p-5">
                  <dt className="text-sm font-medium text-slate-500">Phone</dt>
                  <dd className="mt-1 font-medium text-slate-900">{user.phonenumber}</dd>
                </div>
              )}
              {user.gender && (
                <div className="rounded-2xl bg-slate-50 p-5">
                  <dt className="text-sm font-medium text-slate-500">Gender</dt>
                  <dd className="mt-1 font-medium capitalize text-slate-900">{user.gender}</dd>
                </div>
              )}
            </dl>

            {user.role === "staff" && (
              <section className="mt-10" aria-labelledby="staff-courses-heading">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 id="staff-courses-heading" className="text-xl font-semibold text-slate-900">Your courses</h2>
                    <p className="mt-1 text-sm text-slate-600">Courses assigned to you.</p>
                  </div>
                  <Link to="/courses" className="text-sm font-medium text-blue-700 hover:text-blue-800">Browse all courses →</Link>
                </div>
                {user.doctorCourses?.length ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {user.doctorCourses.map((course) => (
                      <Link key={course.id} to={`/courses/${course.id}`} className="group rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                        <div className="mb-4 flex items-start justify-between gap-3">
                          <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-100 text-blue-700"><AcademicCapIcon className="h-5 w-5" /></span>
                          {course.course_code && <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600">{course.course_code}</span>}
                        </div>
                        <h3 className="font-semibold text-slate-900 group-hover:text-blue-700">{course.name}</h3>
                        <p className="mt-1 text-sm text-slate-600">{course.major?.name || "Academic course"}</p>
                        <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-3 text-sm text-slate-600"><ClockIcon className="h-4 w-4 text-blue-600" />{course.hours ?? 0} credit hours<span className="ml-auto font-medium text-blue-700">Details →</span></div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">No courses are assigned to you yet.</p>
                )}
              </section>
            )}
          </section>
        )}
      </div>
    </main>
  );
}

export default HomePage;
