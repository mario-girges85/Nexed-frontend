import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../users/api/usersApi.ts";
import { type Action, can } from "../permissions.ts";
import { useAuth } from "./useAuth.ts";

export const CURRENT_USER_KEY = ["currentUser"];

export function useCurrentUser() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: CURRENT_USER_KEY,
    queryFn: ({ signal }) => getCurrentUser(signal),
    enabled: isAuthenticated,
    // Read by the navbar, the route guards and pages, so avoid refetching.
    staleTime: 60_000,
  });
}

export function useCan(action: Action) {
  return can(useCurrentUser().data, action);
}
