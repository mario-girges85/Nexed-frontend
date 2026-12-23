import { httpClient } from "../../../shared/api/client.ts";
import { expectArray, expectObject } from "../../../shared/api/expectField.ts";
import {
  type CourseDto,
  type CourseInput,
  toCourse,
  toCourseDto,
} from "./courseAdapter.ts";

const coursePath = (id: number | string) => `/course/${encodeURIComponent(id)}`;

export async function getCourses(signal?: AbortSignal) {
  const payload = await httpClient.request("/course", {
    signal,
    errorMessage: "Unable to load courses. Please try again.",
  });
  return expectArray<CourseDto>(payload, "courseData").map(toCourse);
}

export async function getCourse(id: number | string, signal?: AbortSignal) {
  const payload = await httpClient.request(coursePath(id), {
    signal,
    errorMessage: "Unable to load this course.",
  });
  return toCourse(expectObject<CourseDto>(payload, "courseData"));
}

export async function createCourse(course: CourseInput) {
  await httpClient.request("/course/new-course", {
    method: "POST",
    json: toCourseDto(course),
    errorMessage: "Unable to create the course.",
  });
}

export async function updateCourse(id: number, changes: Partial<CourseInput>) {
  await httpClient.request(coursePath(id), {
    method: "PATCH",
    json: toCourseDto(changes),
    errorMessage: "Unable to update the course.",
  });
}

export async function deleteCourse(id: number) {
  await httpClient.request(coursePath(id), {
    method: "DELETE",
    errorMessage: "Unable to delete the course.",
  });
}
