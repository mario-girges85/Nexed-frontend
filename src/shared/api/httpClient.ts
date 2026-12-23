import { t } from "../i18n/i18n.ts";
import { ApiError } from "./ApiError.ts";

/**
 * What the client needs to know about authentication. The auth feature
 * implements it and the app wires it in, so this module depends on no feature.
 */
export interface AuthProvider {
  getAccessToken(): string | null;
  /** Resolves to a new token, or null when the session is over. */
  refresh(): Promise<string | null>;
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  query?: Record<string, string | number>;
  json?: unknown;
  formData?: FormData;
  /** Attach the access token and refresh it on a 401. Defaults to true. */
  auth?: boolean;
  credentials?: RequestCredentials;
  responseType?: "json" | "blob";
  timeoutMs?: number;
  signal?: AbortSignal;
  /** Shown when the server rejects a request without explaining why. */
  errorMessage?: string;
}

interface HttpClientConfig {
  getBaseUrl(): string | undefined;
  fetch?: typeof fetch;
}

const DEFAULT_TIMEOUT_MS = 30_000;

function getServerMessage(payload: unknown): string | null {
  const message = (payload as { message?: unknown } | null)?.message;
  if (typeof message === "string" && message) return t(message);
  if (Array.isArray(message) && message.length)
    return message.map((part) => t(String(part))).join(", ");
  return null;
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  // A successful response may legitimately have no body, e.g. 204.
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (cause) {
    // An unreadable error body still leaves a useful status code.
    if (!response.ok) return null;
    throw new ApiError(
      t("The server sent a response that could not be read."),
      {
        code: "invalid_response",
        status: response.status,
        cause,
      },
    );
  }
}

export function createHttpClient({
  getBaseUrl,
  fetch: fetchFn = (...args) => fetch(...args),
}: HttpClientConfig) {
  let authProvider: AuthProvider | null = null;

  async function sendWithAuth(
    send: (token: string | null) => Promise<Response>,
  ) {
    const token = authProvider?.getAccessToken();
    if (!authProvider || !token) {
      throw new ApiError(t("You need to sign in to continue."), {
        code: "unauthenticated",
      });
    }

    const response = await send(token);
    if (response.status !== 401) return response;

    // Another request may have refreshed the token while this one was in flight.
    const latestToken = authProvider.getAccessToken();
    const nextToken =
      latestToken && latestToken !== token
        ? latestToken
        : await authProvider.refresh();
    return nextToken ? send(nextToken) : response;
  }

  async function request<T = unknown>(
    path: string,
    options: RequestOptions = {},
  ): Promise<T> {
    const {
      method = "GET",
      query,
      json,
      formData,
      auth = true,
      credentials,
      responseType = "json",
      timeoutMs = DEFAULT_TIMEOUT_MS,
      signal,
      errorMessage = t("Something went wrong. Please try again."),
    } = options;

    const baseUrl = getBaseUrl()?.trim().replace(/\/+$/, "");
    if (!baseUrl) {
      throw new ApiError(
        t("Set VITE_API_BASE_URL in the project .env file first."),
        { code: "config" },
      );
    }

    const search = query
      ? `?${new URLSearchParams(
          Object.entries(query).map(([key, value]) => [key, String(value)]),
        )}`
      : "";
    const url = `${baseUrl}${path}${search}`;

    const controller = new AbortController();
    const abort = () => controller.abort(signal?.reason);
    if (signal?.aborted) abort();
    signal?.addEventListener("abort", abort);
    let didTimeOut = false;
    const timer = setTimeout(() => {
      didTimeOut = true;
      controller.abort();
    }, timeoutMs);

    const send = (token: string | null) => {
      const headers: Record<string, string> = {};
      if (json !== undefined) headers["Content-Type"] = "application/json";
      if (token) headers.Authorization = `Bearer ${token}`;
      return fetchFn(url, {
        method,
        headers,
        credentials,
        body: json !== undefined ? JSON.stringify(json) : formData,
        signal: controller.signal,
      });
    };

    try {
      const response = auth ? await sendWithAuth(send) : await send(null);
      if (response.ok && responseType === "blob") {
        return (await response.blob()) as T;
      }

      const payload = await readJson(response);
      if (!response.ok) {
        throw new ApiError(getServerMessage(payload) ?? errorMessage, {
          code: "http",
          status: response.status,
        });
      }
      return payload as T;
    } catch (error) {
      if (error instanceof ApiError || signal?.aborted) throw error;
      // While offline, the request never left this device.
      const mayHaveBeenSaved = auth && method !== "GET" && navigator.onLine;
      if (didTimeOut) {
        throw new ApiError(
          mayHaveBeenSaved
            ? t(
                "The server took too long to respond. Check the list before trying again, because this may have been saved.",
              )
            : t("The server took too long to respond. Try again."),
          { code: "timeout", mayHaveBeenSaved, cause: error },
        );
      }
      throw new ApiError(
        mayHaveBeenSaved
          ? t(
              "Could not reach the server. Check the list before trying again, because this may have been saved.",
            )
          : t(
              "Could not reach the server. Check your connection and try again.",
            ),
        { code: "network", mayHaveBeenSaved, cause: error },
      );
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }

  return {
    request,
    setAuthProvider(provider: AuthProvider) {
      authProvider = provider;
    },
  };
}
