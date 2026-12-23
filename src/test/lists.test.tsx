import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { UserDto } from "../features/users/api/userAdapter.ts";
import {
  type Handlers,
  button,
  field,
  installFakeApi,
  openApp,
} from "./fakeApi.tsx";

const majors = (count: number): Handlers => ({
  "GET /major": () => [
    200,
    {
      majorData: Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        name: `Major ${index + 1}`,
        type: "credit",
      })),
    },
  ],
});
const users = (...userData: UserDto[]): Handlers => ({
  "GET /user/all-users": () => [
    200,
    { userData, pagination: { totalPages: 3, totalUsers: 25 } },
  ],
});

beforeEach(() => vi.resetModules());

describe("searching and paging", () => {
  it("restores the search and page when going back", async () => {
    installFakeApi();
    const user = await openApp("/courses");
    await user.type(await field("Search courses"), "algo");
    expect(window.location.search).toBe("?search=algo");
    await user.click(screen.getByRole("link", { name: /Algorithms/ }));
    await user.click(await screen.findByRole("link", { name: "All courses" }));
    expect((await field("Search courses")).value).toBe("algo");
    await user.click(screen.getByRole("link", { name: /Algorithms/ }));
    await screen.findByText("Course #1");
    act(() => window.history.back());
    expect((await field("Search courses")).value).toBe("algo");
  });

  it("clears the search when the list is opened again from the menu", async () => {
    installFakeApi();
    const user = await openApp("/courses?search=algo");
    expect((await field("Search courses")).value).toBe("algo");
    await user.click(await button("Initialization"));
    await user.click(await screen.findByRole("menuitem", { name: "Courses" }));
    await waitFor(() =>
      expect(
        screen.getByLabelText<HTMLInputElement>("Search courses").value,
      ).toBe(""),
    );
  });

  it("pages long lists and returns to page 1 on a new search", async () => {
    installFakeApi({ handlers: majors(30) });
    const user = await openApp("/majors");
    expect(await screen.findByText("Page 1 of 2")).toBeTruthy();
    expect(screen.queryByText("Major 25")).toBeNull();
    await user.click(await button("Next"));
    expect(await screen.findByText("Major 25")).toBeTruthy();
    await user.type(await field("Search majors"), "major 3");
    expect(await screen.findByText("Major 30")).toBeTruthy();
    expect(screen.queryByRole("navigation", { name: "Pagination" })).toBeNull();
  });

  it.each(["99", "-1", "abc"])("copes with page=%s", async (page) => {
    installFakeApi({ handlers: majors(30) });
    await openApp(`/majors?page=${page}`);
    expect(await screen.findByText(/Page [12] of 2/)).toBeTruthy();
  });
});

describe("users table", () => {
  const una = {
    id: 7,
    name: "Una",
    email: "una@test.dev",
    role: "student",
    phonenumber: "01012345678",
  };

  it("shows and searches the loaded users", async () => {
    installFakeApi({ handlers: users(una, { id: 8 }) });
    const user = await openApp("/users");
    expect(await screen.findByText("una@test.dev")).toBeTruthy();
    expect(screen.getByText("Unknown")).toBeTruthy();
    await user.type(await field("Search this page"), "zzz");
    expect(await screen.findByText("No users match your search.")).toBeTruthy();
  });

  it("sorts on the server and reverses on a second click", async () => {
    const api = installFakeApi({ handlers: users(una) });
    const user = await openApp("/users?page=2");
    const lastQuery = () =>
      Object.fromEntries(api.last("GET /user/all-users").searchParams);
    await user.click(await button("Phone"));
    await waitFor(() =>
      expect(lastQuery()).toMatchObject({
        page: "1",
        sortBy: "phonenumber",
        sortOrder: "asc",
      }),
    );
    await user.click(await button("Phone"));
    await waitFor(() => expect(lastQuery().sortOrder).toBe("desc"));
    expect(
      screen
        .getByRole("columnheader", { name: "Phone" })
        .getAttribute("aria-sort"),
    ).toBe("descending");
  });

  it("falls back to the initial when a picture fails to load", async () => {
    const profil_image = "http://img.test/missing.png";
    installFakeApi({ handlers: users({ ...una, profil_image }) });
    await openApp("/users");
    fireEvent.error(await screen.findByRole("img", { name: "Una" }));
    expect(screen.queryByRole("img", { name: "Una" })).toBeNull();
    expect(screen.getByText("U")).toBeTruthy();
  });
});
