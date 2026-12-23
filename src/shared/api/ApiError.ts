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
  mayHaveBeenSaved?: boolean;
  cause?: unknown;
}

/** The only error type API modules throw, apart from AbortError on cancellation. */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status?: number;
  /** A change was sent but not answered, so it may have taken effect. */
  readonly mayHaveBeenSaved: boolean;

  constructor(
    message: string,
    { code, status, mayHaveBeenSaved = false, cause }: ApiErrorOptions,
  ) {
    super(message, { cause });
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.mayHaveBeenSaved = mayHaveBeenSaved;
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
