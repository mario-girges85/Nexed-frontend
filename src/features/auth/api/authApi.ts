import { t } from "../../../shared/i18n/i18n.ts";
import { ApiError } from "../../../shared/api/ApiError.ts";
import { httpClient } from "../../../shared/api/client.ts";
import { createSession } from "../session.ts";

interface TokenResponse {
  access_token?: unknown;
}

function readAccessToken(payload: TokenResponse | null): string {
  const token = payload?.access_token;
  if (typeof token !== "string" || !token) {
    throw new ApiError(
      t("The server response did not include an access token."),
      {
        code: "invalid_response",
      },
    );
  }
  return token;
}

export const session = createSession({
  async requestToken() {
    const payload = await httpClient.request<TokenResponse | null>(
      "/user/refresh",
      { method: "POST", auth: false, credentials: "include" },
    );
    return readAccessToken(payload);
  },
});

const SIGNED_OUT = "signed-out";

// Tells the browser's other tabs when the user signs out.
const tabs =
  typeof BroadcastChannel === "undefined"
    ? null
    : new BroadcastChannel("nexed-session");
tabs?.addEventListener("message", ({ data }) => {
  if (data === SIGNED_OUT) session.end();
});

export async function login(credentials: { email: string; password: string }) {
  const payload = await httpClient.request<TokenResponse | null>(
    "/user/login",
    {
      method: "POST",
      auth: false,
      credentials: "include",
      json: credentials,
      errorMessage: t("Unable to log in. Please try again."),
    },
  );
  session.start(readAccessToken(payload));
}

export async function logout() {
  try {
    await httpClient.request("/user/logout", {
      method: "POST",
      auth: false,
      credentials: "include",
      timeoutMs: 5_000,
    });
  } catch {
    // End the local session even if the logout service is unreachable.
  } finally {
    session.end();
    tabs?.postMessage(SIGNED_OUT);
  }
}
