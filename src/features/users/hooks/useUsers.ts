import { useInvalidatingMutation } from "../../../shared/hooks/useInvalidatingMutation.ts";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  type UserListParams,
  createUser,
  getUsers,
  uploadBulkUsers,
} from "../api/usersApi.ts";

const USERS_KEY = ["users"];

export function useUsers(params: UserListParams) {
  return useQuery({
    queryKey: [...USERS_KEY, params],
    queryFn: ({ signal }) => getUsers(params, signal),
    // Keep the current rows on screen while the next page loads.
    placeholderData: keepPreviousData,
  });
}

export const useCreateUser = () =>
  useInvalidatingMutation(createUser, USERS_KEY);

export const useUploadBulkUsers = () =>
  useInvalidatingMutation(uploadBulkUsers, USERS_KEY);
