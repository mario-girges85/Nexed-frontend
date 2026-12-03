import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@material-tailwind/react";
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
          </section>
        )}
      </div>
    </main>
  );
}

export default HomePage;
