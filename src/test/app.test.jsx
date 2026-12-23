import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { installFakeApi } from "./fakeApi.js";

/** Loads a fresh app, so no session or cache leaks between tests. */
async function openApp(path) {
  window.history.replaceState(null, "", path);
  const { default: App } = await import("../app/App.jsx");
  const { default: AppProviders } =
    await import("../app/providers/AppProviders.jsx");
  render(
    <AppProviders>
      <App />
    </AppProviders>,
  );
  return userEvent.setup();
}

const button = (name) => screen.findByRole("button", { name });
const field = (name) => screen.findByLabelText(name);

beforeEach(() => vi.resetModules());

describe("access", () => {
  const signedOut = {
    "POST /user/refresh": () => [401, { message: "No session" }],
  };

  it("returns to the requested page after login", async () => {
    installFakeApi({ handlers: signedOut });
    const user = await openApp("/majors");
    await user.type(await field("Email address"), "ann@test.dev");
    await user.type(await field("Password"), "secret");
    await user.click(await button("Sign in"));
    expect(await screen.findByText("All majors")).toBeTruthy();
    expect(window.location.pathname).toBe("/majors");
  });

  it("sends signed-out visitors from the dashboard to login", async () => {
    installFakeApi({ handlers: signedOut });
    await openApp("/dashboard");
    expect(await field("Email address")).toBeTruthy();
    expect(window.location.pathname).toBe("/login");
  });

  it("sends signed-in users away from the login page", async () => {
    installFakeApi();
    await openApp("/login");
    expect(await screen.findByText("Welcome, Ann")).toBeTruthy();
    expect(window.location.pathname).toBe("/");
  });

  it("recognises a role whatever its letter case", async () => {
    installFakeApi({ role: "Admin" });
    await openApp("/majors");
    expect(await screen.findByText("All majors")).toBeTruthy();
  });

  it("blocks pages and hides controls a role may not use", async () => {
    installFakeApi({ role: "student" });
    await openApp("/users");
    expect(await screen.findByText(/does not have access/)).toBeTruthy();
  });

  it("lets a student browse courses without editing them", async () => {
    installFakeApi({ role: "student" });
    await openApp("/courses");
    expect(await screen.findByText("Algorithms")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Add course/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /Edit|Delete/ })).toBeNull();
  });
});

describe("majors", () => {
  it("shows the list again after saving with an expired token", async () => {
    const api = installFakeApi();
    const user = await openApp("/majors");
    await user.click(await button("Add major"));
    await user.type(await field("Major name"), "  Physics ");
    api.validToken = "expired";
    await user.click(await button("Create major"));
    expect(await screen.findByText("Major created successfully.")).toBeTruthy();
    expect(screen.getByText("All majors")).toBeTruthy();
    expect(api.last("POST /major/new-major").body.name).toBe("Physics");
  });

  it("rejects a blank name", async () => {
    const api = installFakeApi();
    const user = await openApp("/majors");
    await user.click(await button("Add major"));
    await user.type(await field("Major name"), "   ");
    await user.click(await button("Create major"));
    expect((await screen.findByRole("alert")).textContent).toMatch(/empty/);
    expect(api.count("POST /major/new-major")).toBe(0);
  });
});

describe("courses", () => {
  it("offers no actions until the course has loaded", async () => {
    let respond;
    const api = installFakeApi({
      handlers: {
        "GET /course/1": () => new Promise((resolve) => (respond = resolve)),
      },
    });
    const user = await openApp("/courses");
    await user.click(await screen.findByRole("link", { name: /Algorithms/ }));
    expect(await screen.findByText("Loading course…")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Delete/ })).toBeNull();
    respond([200, { courseData: { id: 1, name: "Loaded" } }]);
    expect(await screen.findByText("Loaded")).toBeTruthy();
    expect(api.count("DELETE /course/undefined")).toBe(0);
  });

  it("returns to the list after deleting from the details page", async () => {
    const api = installFakeApi({
      handlers: { "DELETE /course/1": () => [204] },
    });
    const user = await openApp("/courses/1");
    await user.click(await button("Delete course"));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Delete" }));
    expect(
      await screen.findByText("Algorithms deleted successfully."),
    ).toBeTruthy();
    expect(window.location.pathname).toBe("/courses");
    expect(api.count("GET /course/1")).toBe(1);
  });

  it("shows a failed delete as an error", async () => {
    installFakeApi({
      handlers: { "DELETE /course/1": () => [409, { message: "In use" }] },
    });
    const user = await openApp("/courses");
    await user.click(await button("Delete Algorithms"));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Delete" }));
    expect((await within(dialog).findByRole("alert")).textContent).toBe(
      "In use",
    );
  });

  it("sends only the changed fields", async () => {
    const api = installFakeApi();
    const user = await openApp("/courses/1");
    await user.click(await button("Edit course"));
    const hours = await field("Credit hours");
    await user.clear(hours);
    await user.type(hours, "4");
    await user.click(await button("Save changes"));
    await waitFor(() => expect(api.count("PATCH /course/1")).toBe(1));
    expect(api.last("PATCH /course/1").body).toEqual({ hours: 4 });
    expect(
      await screen.findByText("Course updated successfully."),
    ).toBeTruthy();
  });
});

describe("users", () => {
  it("downloads the bulk template as the signed-in user", async () => {
    const api = installFakeApi();
    URL.createObjectURL = vi.fn(() => "blob:template");
    URL.revokeObjectURL = vi.fn();
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockReturnValue();
    const user = await openApp("/users/bulk-upload");
    await user.click(await button("Download Excel template"));
    // The fake API answers 401 unless the access token was sent.
    await waitFor(() => expect(URL.createObjectURL).toHaveBeenCalledOnce());
    expect(api.count("GET /init/bulkusersdownload")).toBe(1);
  });

  it("shows a user's initial when they have no picture", async () => {
    installFakeApi();
    await openApp("/");
    const trigger = await button("Open profile menu");
    await waitFor(() => expect(trigger.textContent).toBe("A"));
    expect(within(trigger).queryByRole("img")).toBeNull();
  });
});
