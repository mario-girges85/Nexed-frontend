import {
  MutationCache,
  type Query,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";
import { ApiError } from "../shared/api/ApiError.ts";

interface QueryClientConfig {
  /** Runs when the server refuses a request with a 403. */
  onForbidden: (query?: Query<unknown, unknown, unknown>) => void;
}

const isForbidden = (error: Error) =>
  error instanceof ApiError && error.status === 403;

export function createQueryClient({ onForbidden }: QueryClientConfig) {
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (isForbidden(error)) onForbidden(query);
      },
    }),
    mutationCache: new MutationCache({
      onError: (error) => {
        if (isForbidden(error)) onForbidden();
        // The change may have been saved, so show what the server has now.
        if (error instanceof ApiError && error.mayHaveBeenSaved)
          queryClient.invalidateQueries();
      },
    }),
    defaultOptions: {
      queries: {
        // Retry once, and only when the server gave no verdict. A timeout has
        // already made the user wait long enough.
        retry: (failureCount, error) =>
          failureCount < 1 &&
          error instanceof ApiError &&
          error.isTransient &&
          error.code !== "timeout",
        refetchOnWindowFocus: false,
        // Report being offline instead of waiting silently.
        networkMode: "always",
      },
      mutations: { networkMode: "always" },
    },
  });
  return queryClient;
}
