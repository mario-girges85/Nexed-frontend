import { ApiError } from "../../shared/api/ApiError.ts";

/**
 * - restoring: checking for an existing session at startup
 * - unreachable: that check could not get an answer, so it is worth retrying
 */
export type SessionState =
  | { status: "restoring"; accessToken: null }
  | { status: "authenticated"; accessToken: string }
  | { status: "anonymous"; accessToken: null }
  | { status: "unreachable"; accessToken: null };

interface SessionConfig {
  /** Exchanges the refresh cookie for a new access token. */
  requestToken(): Promise<string>;
}

export function createSession({ requestToken }: SessionConfig) {
  let state: SessionState = { status: "restoring", accessToken: null };
  let refreshPromise: Promise<string | null> | null = null;
  const listeners = new Set<() => void>();

  function setState(next: SessionState) {
    state = next;
    listeners.forEach((listener) => listener());
  }

  function start(accessToken: string) {
    setState({ status: "authenticated", accessToken });
  }

  function end() {
    setState({ status: "anonymous", accessToken: null });
  }

  async function runRefresh(): Promise<string | null> {
    const stateAtStart = state;
    try {
      const accessToken = await requestToken();
      // A login or logout that happened meanwhile is newer than this answer.
      if (state !== stateAtStart) return state.accessToken;
      start(accessToken);
      return accessToken;
    } catch (error) {
      if (state !== stateAtStart) return state.accessToken;
      // Only a definite "no" ends the session. An outage must not sign users out.
      if (error instanceof ApiError && error.isTransient) throw error;
      end();
      return null;
    }
  }

  function refresh() {
    refreshPromise ??= runRefresh().finally(() => {
      refreshPromise = null;
    });
    return refreshPromise;
  }

  async function restore() {
    if (state.status === "authenticated") return;
    if (state.status !== "restoring") {
      setState({ status: "restoring", accessToken: null });
    }
    try {
      await refresh();
    } catch {
      if (state.status === "restoring") {
        setState({ status: "unreachable", accessToken: null });
      }
    }
  }

  return {
    getState: () => state,
    getAccessToken: () => state.accessToken,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    start,
    end,
    refresh,
    restore,
  };
}
