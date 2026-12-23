import { expect, it } from "vitest";
import { findDependentIds } from "./prerequisites.ts";

const course = (id: number, ...prerequisiteIds: number[]) => ({
  id,
  prerequisiteIds,
});

it("finds direct and indirect dependents", () => {
  const courses = [course(1), course(2, 1), course(3, 2), course(4)];
  expect([...findDependentIds(courses, 1)].sort()).toEqual([2, 3]);
  expect(findDependentIds(courses, 3).size).toBe(0);
});

it("stops on courses that already need each other", () => {
  const courses = [course(1, 2), course(2, 1)];
  expect([...findDependentIds(courses, 1)].sort()).toEqual([1, 2]);
});
