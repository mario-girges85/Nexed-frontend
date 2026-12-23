import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../users/api/usersApi.ts";
import { can } from "../permissions.ts";
import { useAuth } from "./useAuth.js";

export function useCurrentUser() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: ({ signal }) => getCurrentUser(signal),
    enabled: isAuthenticated,
    // Read by the navbar, the route guards and pages, so avoid refetching.
    staleTime: 60_000,
  });
}

export function useCan(action) {
  return can(useCurrentUser().data, action);
}
