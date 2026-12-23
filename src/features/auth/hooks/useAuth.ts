import { useSyncExternalStore } from "react";
import { login, logout, session } from "../api/authApi.ts";

/** The components' only entry point to the session. */
export function useAuth() {
  const { status } = useSyncExternalStore(session.subscribe, session.getState);
  return {
    status,
    isAuthenticated: status === "authenticated",
    login,
    logout,
    retry: session.restore,
  };
}
