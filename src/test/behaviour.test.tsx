import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { button, field, installFakeApi, openApp } from "./fakeApi.tsx";

beforeEach(() => vi.resetModules());

/** Leaves the majors page with an edited, unsaved form. */
async function changeMajorName() {
  const user = await openApp("/majors");
  await user.click(await button("Edit Computing"));
  await user.type(await field("Major name"), "!");
  return user;
}

describe("replacing an unsaved form", () => {
  it("asks first and keeps the form when told to", async () => {
    installFakeApi();
    const user = await changeMajorName();
    await user.click(await button("Delete Computing"));
    await user.click(await button("Keep editing"));
    expect((await field("Major name")).value).toBe("Computing!");

    await user.click(await button("Add major"));
    await user.click(await button("Discard changes"));
    expect((await field("Major name")).value).toBe("");
  });

  it("does not ask when nothing was changed", async () => {
    installFakeApi();
    const user = await openApp("/courses/1");
    await user.click(await button("Edit course"));
    await user.click(await button("Delete course"));
    expect(await screen.findByText("Delete Algorithms?")).toBeTruthy();
  });

  it("asks on the course details page too", async () => {
    installFakeApi();
    const user = await openApp("/courses/1");
    await user.click(await button("Edit course"));
    await user.type(await field("Course name"), "!");
    await user.click(await button("Delete course"));
    expect(await screen.findByText("Discard your changes?")).toBeTruthy();
  });

  it("does nothing when the same row is edited again", async () => {
    installFakeApi();
    const user = await changeMajorName();
    await user.click(await button("Edit Computing"));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect((await field("Major name")).value).toBe("Computing!");
  });
});

describe("session", () => {
  it("signs out when another tab signs out", async () => {
    installFakeApi();
    await openApp("/majors");
    await screen.findByText("All majors");
    const otherTab = new BroadcastChannel("nexed-session");
    otherTab.postMessage("signed-out");
    expect(await field("Email address")).toBeTruthy();
    otherTab.close();
  });

  it("tells other tabs when signing out here", async () => {
    installFakeApi();
    const otherTab = new BroadcastChannel("nexed-session");
    const onMessage = vi.fn();
    otherTab.addEventListener("message", ({ data }) => onMessage(data));
    await openApp("/logout");
    await waitFor(() => expect(onMessage).toHaveBeenCalledWith("signed-out"));
    otherTab.close();
  });

  it("does not flash the login form while the session is checked", async () => {
    installFakeApi({
      handlers: { "POST /user/refresh": () => new Promise(() => {}) },
    });
    await openApp("/login");
    expect(await screen.findByText("Checking your session…")).toBeTruthy();
    expect(screen.queryByLabelText("Email address")).toBeNull();
  });

  it("removes access as soon as the server refuses a change", async () => {
    let role = "admin";
    installFakeApi({
      handlers: {
        "GET /user/me": () => [200, { userData: { id: 1, name: "Ann", role } }],
        "DELETE /major/1": () => [403, { message: "Forbidden" }],
      },
    });
    const user = await openApp("/majors");
    await user.click(await button("Delete Computing"));
    role = "student";
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Delete" }));
    expect(await screen.findByText(/does not have access/)).toBeTruthy();
  });

  it("does not reload the user forever when that is refused", async () => {
    const api = installFakeApi({
      handlers: { "GET /user/me": () => [403, { message: "Forbidden" }] },
    });
    await openApp("/majors");
    await screen.findByText("Forbidden");
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(api.count("GET /user/me")).toBe(1);
  });
});

describe("accessibility", () => {
  it("moves focus to the new page after navigating", async () => {
    installFakeApi();
    const user = await openApp("/courses");
    await user.click(await screen.findByRole("link", { name: /Algorithms/ }));
    await screen.findByText("Course #1");
    expect(document.activeElement).toBe(screen.getByRole("main"));
  });

  it("supports the keyboard in menus", async () => {
    installFakeApi();
    const user = await openApp("/");
    const trigger = await button("Open profile menu");
    trigger.focus();
    await user.keyboard("{ArrowDown}");
    const focused = () => document.activeElement?.textContent;
    expect(focused()).toBe("My Profile");
    // Disabled items are skipped.
    await user.keyboard("{ArrowDown}");
    expect(focused()).toBe("Sign Out");
    await user.keyboard("{ArrowDown}");
    expect(focused()).toBe("My Profile");
    await user.keyboard("s");
    expect(focused()).toBe("Sign Out");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    await user.click(trigger);
    expect(await screen.findByRole("menu")).toBeTruthy();
    await user.click(document.body);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});
