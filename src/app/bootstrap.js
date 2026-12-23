import { session } from "../features/auth/api/authApi.ts";
import { httpClient } from "../shared/api/client.ts";
import { createQueryClient } from "./queryClient.js";

// Composition root: the one place where concrete modules are connected.
export const queryClient = createQueryClient();

httpClient.setAuthProvider(session);

// Never show one user's cached data to the next.
session.subscribe(() => {
  if (session.getState().status !== "authenticated") queryClient.clear();
});
