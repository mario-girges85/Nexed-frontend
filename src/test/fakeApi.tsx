import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

const jsonResponse = (status: number, body?: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), { status });

interface FakeRequest {
  key: string;
  searchParams: URLSearchParams;
  // Tests read whichever fields they sent.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body: any;
}

export type FakeResponse = [status: number, body?: unknown];

export type Handlers = Record<
  string,
  (request: FakeRequest) => FakeResponse | Promise<FakeResponse>
>;

interface FakeApiOptions {
  role?: string;
  handlers?: Handlers;
}

/**
 * Replaces fetch with an in-memory backend. `handlers` maps "METHOD /path" to
 * `(request) => [status, body]` and overrides the defaults.
 */
export function installFakeApi({
  role = "admin",
  handlers = {},
}: FakeApiOptions = {}) {
  const course = {
    id: 1,
    name: "Algorithms",
    course_code: "CS1",
    hours: 3,
    hours_required: 0,
    majorId: 1,
    major: { id: 1, name: "Computing" },
    doctorId: 1,
    doctor: { id: 1, name: "Dr Noor" },
    prerequisites: [],
  };
  const api = {
    validToken: null as string | null,
    tokensIssued: 0,
    requests: [] as FakeRequest[],
    issueToken(): FakeResponse {
      api.tokensIssued += 1;
      api.validToken = `token-${api.tokensIssued}`;
      return [200, { access_token: api.validToken }];
    },
    count: (key: string) =>
      api.requests.filter((item) => item.key === key).length,
    last(key: string) {
      const request = api.requests.findLast((item) => item.key === key);
      if (!request) throw new Error(`No request was sent to ${key}.`);
      return request;
    },
  };
  const open: Handlers = {
    "POST /user/refresh": () => api.issueToken(),
    "POST /user/login": () => api.issueToken(),
    "POST /user/logout": () => [200, {}],
  };
  const secured: Handlers = {
    "GET /user/me": () => [
      200,
      { userData: { id: 1, name: "Ann", email: "ann@test.dev", role } },
    ],
    "GET /major": () => [
      200,
      { majorData: [{ id: 1, name: "Computing", type: "credit" }] },
    ],
    "GET /user/all-users": () => [
      200,
      { userData: [], pagination: { totalPages: 1, totalUsers: 0 } },
    ],
    "GET /doctor": () => [200, { doctorData: [{ id: 1, name: "Dr Noor" }] }],
    "GET /course": () => [200, { courseData: [course] }],
    "GET /course/1": () => [200, { courseData: course }],
  };

  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    const { method, body } = init;
    const headers = init.headers as Record<string, string>;
    const { pathname, searchParams } = new URL(url);
    const key = `${method} ${pathname}`;
    const request = {
      key,
      searchParams,
      body: typeof body === "string" ? JSON.parse(body) : body,
    };
    api.requests.push(request);

    if (!open[key] && headers.Authorization !== `Bearer ${api.validToken}`) {
      return jsonResponse(401, { message: "Token expired" });
    }
    const handler = handlers[key] ?? open[key] ?? secured[key];
    if (!handler) return jsonResponse(200, { message: "ok" });
    return jsonResponse(...(await handler(request)));
  });
  return api;
}

/** Loads a fresh app, so no session or cache leaks between tests. */
export async function openApp(path: string, state: unknown = null) {
  window.history.replaceState(state, "", path);
  const { default: App } = await import("../app/App.tsx");
  const { default: AppProviders } =
    await import("../app/providers/AppProviders.tsx");
  render(
    <AppProviders>
      <App />
    </AppProviders>,
  );
  return userEvent.setup();
}

type Name = string | RegExp;

export const button = (name: Name) =>
  screen.findByRole<HTMLButtonElement>("button", { name });
export const field = (name: Name) =>
  screen.findByLabelText<HTMLInputElement>(name);
export const dialog = () => screen.findByRole<HTMLDialogElement>("dialog");
export const fileInput = () => {
  const input = document.querySelector<HTMLInputElement>("input[type=file]");
  if (!input) throw new Error("There is no file input.");
  return input;
};
