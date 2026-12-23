import {
  type QueryKey,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

/** A mutation that reloads the queries under `queryKey` when it succeeds. */
export function useInvalidatingMutation<Variables, Data>(
  mutationFn: (variables: Variables) => Promise<Data>,
  queryKey: QueryKey,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });
}
