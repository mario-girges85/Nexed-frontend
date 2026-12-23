import { session } from "../features/auth/api/authApi.ts";
import { CURRENT_USER_KEY } from "../features/auth/hooks/useCurrentUser.js";
import { httpClient } from "../shared/api/client.ts";
import { createQueryClient } from "./queryClient.js";

// Composition root: the one place where concrete modules are connected.
export const queryClient = createQueryClient({
  // The user's role may have changed since it was loaded. The user query is
  // skipped because refetching it after its own failure would never end.
  onForbidden(query) {
    if (query?.queryKey[0] !== CURRENT_USER_KEY[0]) {
      queryClient.invalidateQueries({ queryKey: CURRENT_USER_KEY });
    }
  },
});

httpClient.setAuthProvider(session);

// Never show one user's cached data to the next.
session.subscribe(() => {
  if (session.getState().status !== "authenticated") queryClient.clear();
});
