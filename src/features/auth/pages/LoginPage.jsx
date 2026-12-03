import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Typography } from "@material-tailwind/react";
import {
  ArrowLeftIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";
import { loginUser } from "../api/authApi.js";
import nexedLogo from "../../../shared/assets/brand/logo.svg";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);

    try {
      await loginUser({ email: email.trim(), password });
      navigate("/", { replace: true });
    } catch (loginError) {
      setError(loginError.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative isolate flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl"
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <section className="hidden lg:block">
          <img
            src={nexedLogo}
            alt="Nexed"
            className="mb-8 h-20 w-28 object-contain object-left"
          />
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Nexed Edu
          </p>
          <h1 className="max-w-lg text-5xl font-semibold leading-tight text-slate-900">
            Keep learning. Keep moving forward.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-slate-600">
            Sign in to continue to your learning space.
          </p>
        </section>

        <section className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back to home
          </Link>

          <img
            src={nexedLogo}
            alt="Nexed"
            className="mb-6 h-14 w-20 object-contain lg:hidden"
          />
          <Typography
            as="h2"
            variant="h3"
            color="blue-gray"
            className="font-semibold"
          >
            Welcome back
          </Typography>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Enter your email and password to sign in.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 transition hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}
            {success && (
              <p
                role="status"
                className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700"
              >
                {success}
              </p>
            )}

            <Button
              type="submit"
              color="blue"
              fullWidth
              disabled={isSubmitting}
              className="rounded-xl py-3 text-sm font-semibold normal-case shadow-md shadow-blue-500/20"
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;
