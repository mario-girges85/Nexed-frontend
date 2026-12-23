import { QueryClient } from "@tanstack/react-query";

export function createQueryClient() {
  return new QueryClient({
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
}
