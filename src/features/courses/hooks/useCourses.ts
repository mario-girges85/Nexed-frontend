import { createOrUpdate } from "../../../shared/lib/recordChange.ts";
import { useInvalidatingMutation } from "../../../shared/hooks/useInvalidatingMutation.ts";
import { useQuery } from "@tanstack/react-query";
import {
  createCourse,
  deleteCourse,
  getCourse,
  getCourses,
  updateCourse,
} from "../api/coursesApi.ts";

const COURSES_KEY = ["courses"];
const LIST_KEY = [...COURSES_KEY, "list"];
const DETAILS_KEY = [...COURSES_KEY, "details"];

export function useCourses() {
  return useQuery({
    queryKey: LIST_KEY,
    queryFn: ({ signal }) => getCourses(signal),
  });
}

export function useCourse(id: number | string) {
  return useQuery({
    queryKey: [...DETAILS_KEY, String(id)],
    queryFn: ({ signal }) => getCourse(id, signal),
    // Edits start from this data, so never begin one from an old copy.
    gcTime: 0,
  });
}

/** Creates a course, or updates one when `id` is given. */
export const useSaveCourse = () =>
  useInvalidatingMutation(
    createOrUpdate(createCourse, updateCourse),
    COURSES_KEY,
  );

// Only the list: refetching the deleted course's details would be a 404.
export const useDeleteCourse = () =>
  useInvalidatingMutation(deleteCourse, LIST_KEY);
