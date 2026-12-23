import type { Course } from "./api/courseAdapter.ts";

/**
 * Finds the courses that already need `courseId`, directly or through other
 * courses. Making one of them its prerequisite would make both impossible.
 */
export function findDependentIds(
  courses: Pick<Course, "id" | "prerequisiteIds">[],
  courseId: number,
) {
  const dependentIds = new Set<number>();
  // Grows while it is being read, until no new dependents are found.
  const pending = [courseId];
  for (const requiredId of pending) {
    for (const { id, prerequisiteIds } of courses) {
      if (!dependentIds.has(id) && prerequisiteIds.includes(requiredId)) {
        dependentIds.add(id);
        pending.push(id);
      }
    }
  }
  return dependentIds;
}
