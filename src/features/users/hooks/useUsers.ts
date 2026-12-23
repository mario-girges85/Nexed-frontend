import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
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

function useUsersMutation<Variables, Data>(
  mutationFn: (variables: Variables) => Promise<Data>,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: USERS_KEY }),
  });
}

export const useCreateUser = () => useUsersMutation(createUser);
export const useUploadBulkUsers = () => useUsersMutation(uploadBulkUsers);
