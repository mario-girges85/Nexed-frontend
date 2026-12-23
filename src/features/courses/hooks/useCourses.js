import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCourse,
  deleteCourse,
  getCourse,
  getCourses,
  updateCourse,
} from "../api/coursesApi.ts";

const LIST_KEY = ["courses", "list"];
const DETAILS_KEY = ["courses", "details"];

export function useCourses() {
  return useQuery({
    queryKey: LIST_KEY,
    queryFn: ({ signal }) => getCourses(signal),
  });
}

export function useCourse(id) {
  return useQuery({
    queryKey: [...DETAILS_KEY, String(id)],
    queryFn: ({ signal }) => getCourse(id, signal),
    // Edits start from this data, so never begin one from an old copy.
    gcTime: 0,
  });
}

/** Creates a course, or updates one when `id` is given. */
export function useSaveCourse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }) =>
      id === undefined ? createCourse(values) : updateCourse(id, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["courses"] }),
  });
}

export function useDeleteCourse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCourse,
    // Only the list: refetching the deleted course's details would be a 404.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: LIST_KEY }),
  });
}
