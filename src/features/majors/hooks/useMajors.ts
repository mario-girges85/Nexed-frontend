import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MajorInput } from "../api/majorAdapter.ts";
import {
  createMajor,
  deleteMajor,
  getMajors,
  updateMajor,
} from "../api/majorsApi.ts";

type MajorChange =
  | { id?: undefined; values: MajorInput }
  | { id: number; values: Partial<MajorInput> };

const MAJORS_KEY = ["majors"];

export function useMajors() {
  return useQuery({
    queryKey: MAJORS_KEY,
    queryFn: ({ signal }) => getMajors(signal),
  });
}

function useMajorMutation<Variables>(
  mutationFn: (variables: Variables) => Promise<void>,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MAJORS_KEY }),
  });
}

/** Creates a major, or updates one when `id` is given. */
export const useSaveMajor = () =>
  useMajorMutation((change: MajorChange) =>
    change.id === undefined
      ? createMajor(change.values)
      : updateMajor(change.id, change.values),
  );

export const useDeleteMajor = () => useMajorMutation(deleteMajor);
