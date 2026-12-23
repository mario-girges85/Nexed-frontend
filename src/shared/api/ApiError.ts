export type ApiErrorCode =
  | "config"
  | "network"
  | "timeout"
  | "unauthenticated"
  | "http"
  | "invalid_response";

interface ApiErrorOptions {
  code: ApiErrorCode;
  status?: number;
  cause?: unknown;
}

/** The only error type API modules throw, apart from AbortError on cancellation. */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status?: number;

  constructor(message: string, { code, status, cause }: ApiErrorOptions) {
    super(message, { cause });
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }

  /** The server did not give a verdict, so trying again may succeed. */
  get isTransient(): boolean {
    return (
      this.code === "network" ||
      this.code === "timeout" ||
      this.status === 408 ||
      this.status === 429 ||
      (this.status !== undefined && this.status >= 500)
    );
  }
}
