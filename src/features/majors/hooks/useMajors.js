import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createMajor,
  deleteMajor,
  getMajors,
  updateMajor,
} from "../api/majorsApi.ts";

const MAJORS_KEY = ["majors"];

export function useMajors() {
  return useQuery({
    queryKey: MAJORS_KEY,
    queryFn: ({ signal }) => getMajors(signal),
  });
}

function useMajorMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MAJORS_KEY }),
  });
}

/** Creates a major, or updates one when `id` is given. */
export const useSaveMajor = () =>
  useMajorMutation(({ id, values }) =>
    id === undefined ? createMajor(values) : updateMajor(id, values),
  );

export const useDeleteMajor = () => useMajorMutation(deleteMajor);
