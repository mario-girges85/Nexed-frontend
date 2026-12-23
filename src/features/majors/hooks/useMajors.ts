import { createOrUpdate } from "../../../shared/lib/recordChange.ts";
import { useInvalidatingMutation } from "../../../shared/hooks/useInvalidatingMutation.ts";
import { useQuery } from "@tanstack/react-query";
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

/** Creates a major, or updates one when `id` is given. */
export const useSaveMajor = () =>
  useInvalidatingMutation(createOrUpdate(createMajor, updateMajor), MAJORS_KEY);

export const useDeleteMajor = () =>
  useInvalidatingMutation(deleteMajor, MAJORS_KEY);
