import { expect, it } from "vitest";
import { can } from "./permissions.ts";

it.each([
  ["admin", "users.manage", true],
  ["employee", "users.manage", false],
  ["employee", "majors.manage", true],
  ["staff", "courses.view", true],
  ["staff", "courses.manage", false],
  ["student", "courses.manage", false],
  ["unknown", "courses.view", false],
] as const)("%s, %s: %s", (role, action, expected) => {
  expect(can({ role }, action)).toBe(expected);
});

it("denies everything without a user", () => {
  expect(can(undefined, "courses.view")).toBe(false);
});
