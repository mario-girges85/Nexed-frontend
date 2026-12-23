import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

/** `onForbidden(query)` runs when the server refuses a request with a 403. */
export function createQueryClient({ onForbidden }) {
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (error.status === 403) onForbidden(query);
      },
    }),
    mutationCache: new MutationCache({
      onError: (error) => {
        if (error.status === 403) onForbidden();
        // The change may have been saved, so show what the server has now.
        if (error.code === "timeout") queryClient.invalidateQueries();
      },
    }),
    defaultOptions: {
      queries: {
        // Retry once, and only when the server gave no verdict. A timeout has
        // already made the user wait long enough.
        retry: (failureCount, error) =>
          failureCount < 1 && error.isTransient && error.code !== "timeout",
        refetchOnWindowFocus: false,
        // Report being offline instead of waiting silently.
        networkMode: "always",
      },
      mutations: { networkMode: "always" },
    },
  });
  return queryClient;
}
