/**
 * Finds the courses that already need `courseId`, directly or through other
 * courses. Making one of them its prerequisite would make both impossible.
 */
export function findDependentIds(courses, courseId) {
  const dependentIds = new Set();
  const pending = [courseId];
  while (pending.length > 0) {
    const requiredId = pending.pop();
    for (const { id, prerequisiteIds } of courses) {
      if (!dependentIds.has(id) && prerequisiteIds.includes(requiredId)) {
        dependentIds.add(id);
        pending.push(id);
      }
    }
  }
  return dependentIds;
}
