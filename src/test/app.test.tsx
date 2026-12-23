import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  type FakeResponse,
  type Handlers,
  button,
  dialog,
  field,
  fileInput,
  installFakeApi,
  openApp,
} from "./fakeApi.tsx";

beforeEach(() => vi.resetModules());

describe("access", () => {
  const signedOut: Handlers = {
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

type AppUser = Awaited<ReturnType<typeof openApp>>;

async function signOut(user: AppUser) {
  await user.click(await button("Open profile menu"));
  await user.click(await screen.findByRole("menuitem", { name: "Sign Out" }));
}

async function startNewUser() {
  const user = await openApp("/users/create");
  await user.type(await field("Full name"), "Sam");
  return user;
}

async function fillNewMajor(name: string) {
  const user = await openApp("/majors");
  await user.click(await button("Add major"));
  await user.type(await field("Major name"), name);
  return user;
}

describe("majors", () => {
  it("shows the list again after saving with an expired token", async () => {
    const api = installFakeApi();
    const user = await fillNewMajor("  Physics ");
    api.validToken = "expired";
    await user.click(await button("Create major"));
    expect(await screen.findByText("Major created successfully.")).toBeTruthy();
    expect(screen.getByText("All majors")).toBeTruthy();
    expect(api.last("POST /major/new-major").body.name).toBe("Physics");
  });

  it("keeps the delete dialog open until the server answers", async () => {
    let respond!: (response: FakeResponse) => void;
    installFakeApi({
      handlers: {
        "DELETE /major/1": () => new Promise((resolve) => (respond = resolve)),
      },
    });
    const user = await openApp("/majors");
    await user.click(await button("Delete Computing"));
    const confirm = await dialog();
    await user.click(within(confirm).getByRole("button", { name: "Delete" }));
    await within(confirm).findByText("Deleting…");
    // What a browser does on a repeated Escape.
    confirm.open = false;
    fireEvent(confirm, new Event("close"));
    expect(confirm.open).toBe(true);
    respond([409, { message: "In use" }]);
    expect(await within(confirm).findByText("In use")).toBeTruthy();
  });

  it("rejects a blank name", async () => {
    const api = installFakeApi();
    const user = await fillNewMajor("   ");
    await user.click(await button("Create major"));
    expect((await screen.findByRole("alert")).textContent).toMatch(/empty/);
    expect(api.count("POST /major/new-major")).toBe(0);
  });
});

describe("courses", () => {
  it("searches by name, code, major or doctor", async () => {
    installFakeApi();
    const user = await openApp("/courses");
    const search = await field("Search courses");
    await user.type(search, "noor");
    expect(screen.getByText("Algorithms")).toBeTruthy();
    await user.type(search, "x");
    expect(screen.queryByText("Algorithms")).toBeNull();
    expect(screen.getByText("No courses match your search.")).toBeTruthy();
  });

  it("offers no actions until the course has loaded", async () => {
    let respond!: (response: FakeResponse) => void;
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
    const confirm = await dialog();
    await user.click(within(confirm).getByRole("button", { name: "Delete" }));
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
    const confirm = await dialog();
    await user.click(within(confirm).getByRole("button", { name: "Delete" }));
    expect((await within(confirm).findByRole("alert")).textContent).toBe(
      "In use",
    );
  });

  it("does not claim there are no prerequisites while they load", async () => {
    installFakeApi({
      handlers: { "GET /course": () => new Promise(() => {}) },
    });
    const user = await openApp("/courses/1");
    await user.click(await button("Edit course"));
    expect(await screen.findByText("Loading courses…")).toBeTruthy();
    expect(screen.queryByText(/No other courses/)).toBeNull();
  });

  it("does not let two courses require each other", async () => {
    const course = (
      id: number,
      name: string,
      prerequisites: { id: number; name: string }[] = [],
    ) => ({
      id,
      name,
      course_code: `C${id}`,
      prerequisites,
    });
    installFakeApi({
      handlers: {
        "GET /course": () => [
          200,
          {
            courseData: [
              course(1, "Algorithms"),
              course(2, "Compilers", [{ id: 1, name: "Algorithms" }]),
              course(3, "Databases"),
            ],
          },
        ],
      },
    });
    const user = await openApp("/courses/1");
    await user.click(await button("Edit course"));
    expect(
      (
        await screen.findByRole<HTMLInputElement>("checkbox", {
          name: /Compilers/,
        })
      ).disabled,
    ).toBe(true);
    expect(
      screen.getByRole<HTMLInputElement>("checkbox", { name: /Databases/ })
        .disabled,
    ).toBe(false);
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

describe("navigation", () => {
  it("shows a not-found page for an unknown address", async () => {
    installFakeApi();
    await openApp("/nope");
    expect(
      await screen.findByRole("heading", { name: "Page not found" }),
    ).toBeTruthy();
  });

  it("labels the dashboard as sample data and disables its controls", async () => {
    installFakeApi();
    await openApp("/dashboard");
    expect(await screen.findByText("Sample data.")).toBeTruthy();
    expect((await button("Export CSV")).disabled).toBe(true);
    expect((await button("Notifications")).disabled).toBe(true);
  });

  it("asks before signing out of an unsaved form", async () => {
    const api = installFakeApi();
    const user = await startNewUser();
    await signOut(user);
    await user.click(await button("Keep editing"));
    expect((await field("Full name")).value).toBe("Sam");
    expect(api.count("POST /user/logout")).toBe(0);

    await signOut(user);
    await user.click(await button("Leave page"));
    expect(await field("Email address")).toBeTruthy();
    expect(api.count("POST /user/logout")).toBeGreaterThan(0);
  });

  it("leaves an untouched form without asking", async () => {
    installFakeApi();
    const user = await openApp("/users/create");
    await user.click(
      await screen.findByRole("link", { name: "Back to users" }),
    );
    expect(await screen.findByText("Users list")).toBeTruthy();
  });
});

describe("users", () => {
  it("does not ask about unsaved changes after creating a user", async () => {
    const api = installFakeApi();
    const user = await startNewUser();
    await user.type(await field("Email"), "sam@test.dev");
    await user.type(await field("Password"), "password1");
    await user.type(await field(/National ID/), "12345678901234");
    await user.type(await field(/Phone number/), "01234567890");
    fireEvent.change(await field(/Birth date/), {
      target: { value: "2002-08-05" },
    });
    await user.click(await button("Create user"));
    expect(await screen.findByText("User created successfully.")).toBeTruthy();
    expect(api.last("POST /user/signup").body).toEqual({
      name: "Sam",
      email: "sam@test.dev",
      password: "password1",
      national_id: "12345678901234",
      phonenumber: "01234567890",
      role: "student",
      birth_day: 5,
      birth_month: 8,
      birth_year: 2002,
    });
    expect(screen.queryByText("Leave without saving?")).toBeNull();
  });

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

  it("clears a template error when a file is chosen", async () => {
    installFakeApi({
      handlers: {
        "GET /init/bulkusersdownload": () => [400, { message: "No template" }],
      },
    });
    const user = await openApp("/users/bulk-upload");
    await user.click(await button("Download Excel template"));
    await screen.findByText("No template");
    await user.upload(
      fileInput(),
      new File(["x"], "users.xlsx", {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    );
    expect(await screen.findByText("users.xlsx")).toBeTruthy();
    expect(screen.queryByText("No template")).toBeNull();
  });

  it("returns to page 1 when there are no users", async () => {
    installFakeApi({
      handlers: {
        "GET /user/all-users": () => [
          200,
          {
            userData: [],
            pagination: { page: 5, totalPages: 0, totalUsers: 0 },
          },
        ],
      },
    });
    await openApp("/users?page=5");
    expect(await screen.findByText("Page 1 of 1")).toBeTruthy();
  });

  it("drops the success notice when the list changes", async () => {
    installFakeApi({
      handlers: {
        "GET /user/all-users": () => [
          200,
          { userData: [], pagination: { totalPages: 2, totalUsers: 12 } },
        ],
      },
    });
    const state = { usr: { notice: "User created successfully." }, idx: 0 };
    const user = await openApp("/users", state);
    await screen.findByText("User created successfully.");
    await user.click(await button("Next"));
    await screen.findByText("Page 2 of 2");
    expect(screen.queryByText("User created successfully.")).toBeNull();
  });

  it("shows a user's initial when they have no picture", async () => {
    installFakeApi();
    await openApp("/");
    const trigger = await button("Open profile menu");
    await waitFor(() => expect(trigger.textContent).toBe("A"));
    expect(within(trigger).queryByRole("img")).toBeNull();
  });
});
