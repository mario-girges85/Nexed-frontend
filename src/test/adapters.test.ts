import { describe, expect, it } from "vitest";
import {
  toCourse,
  toCourseDto,
  toCourseInput,
} from "../features/courses/api/courseAdapter.ts";
import {
  toMajor,
  toMajorDto,
  toMajorInput,
} from "../features/majors/api/majorAdapter.ts";
import { getChanges } from "../shared/lib/getChanges.ts";

describe("adapters", () => {
  it("finds no changes in an untouched major without a description", () => {
    const major = toMajorInput(
      toMajor({ id: 1, name: "CS", type: "credit", describtion: null }),
    );
    expect(getChanges(major, { ...major })).toEqual({});
  });

  it("sends only the changed major fields, under the backend's names", () => {
    const major = toMajorInput(toMajor({ id: 1, name: "CS", type: "credit" }));
    const changes = getChanges(major, { ...major, description: "New" });
    expect(toMajorDto(changes)).toEqual({ describtion: "New" });
  });

  it("normalises course IDs, numbers and prerequisite order", () => {
    const course = toCourse({
      id: 1,
      hours: "3",
      major: { id: 7, name: "CS" },
      prerequisites: [{ id: 10 }, { id: 9 }],
    });
    expect(course).toMatchObject({
      hours: 3,
      majorId: 7,
      majorName: "CS",
      doctorId: null,
      prerequisiteIds: [9, 10],
    });
  });

  it("can unassign a doctor", () => {
    const course = toCourseInput(toCourse({ id: 1, doctorId: 4 }));
    const changes = getChanges(course, { ...course, doctorId: null });
    expect(toCourseDto(changes)).toEqual({ doctorId: null });
  });
});
