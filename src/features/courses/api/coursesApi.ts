import { t } from "../../../shared/i18n/i18n.ts";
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
    errorMessage: t("Unable to load courses. Please try again."),
  });
  return expectArray<CourseDto>(payload, "courseData").map(toCourse);
}

export async function getCourse(id: number | string, signal?: AbortSignal) {
  const payload = await httpClient.request(coursePath(id), {
    signal,
    errorMessage: t("Unable to load this course."),
  });
  return toCourse(expectObject<CourseDto>(payload, "courseData"));
}

export async function createCourse(course: CourseInput) {
  await httpClient.request("/course/new-course", {
    method: "POST",
    json: toCourseDto(course),
    errorMessage: t("Unable to create the course."),
  });
}

export async function updateCourse(id: number, changes: Partial<CourseInput>) {
  await httpClient.request(coursePath(id), {
    method: "PATCH",
    json: toCourseDto(changes),
    errorMessage: t("Unable to update the course."),
  });
}

export async function deleteCourse(id: number) {
  await httpClient.request(coursePath(id), {
    method: "DELETE",
    errorMessage: t("Unable to delete the course."),
  });
}
