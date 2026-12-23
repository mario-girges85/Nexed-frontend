import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createUser, getUsers, uploadBulkUsers } from "../api/usersApi.ts";

const USERS_KEY = ["users"];

export function useUsers(params) {
  return useQuery({
    queryKey: [...USERS_KEY, params],
    queryFn: ({ signal }) => getUsers(params, signal),
    // Keep the current rows on screen while the next page loads.
    placeholderData: keepPreviousData,
  });
}

function useUsersMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: USERS_KEY }),
  });
}

export const useCreateUser = () => useUsersMutation(createUser);
export const useUploadBulkUsers = () => useUsersMutation(uploadBulkUsers);
