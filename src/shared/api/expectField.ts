import { t } from "../i18n/i18n.ts";
import { ApiError } from "./ApiError.ts";

function invalidResponse(field: string) {
  return new ApiError(
    t('The server response did not include "{field}".', { field }),
    {
      code: "invalid_response",
    },
  );
}

/** Reads a required object from a response envelope such as `{ userData: {…} }`. */
export function expectObject<T>(payload: unknown, field: string): T {
  const value = (payload as Record<string, unknown> | null)?.[field];
  if (!value || typeof value !== "object") throw invalidResponse(field);
  return value as T;
}

/** Reads a required list from a response envelope such as `{ majorData: […] }`. */
export function expectArray<T>(payload: unknown, field: string): T[] {
  const value = (payload as Record<string, unknown> | null)?.[field];
  if (!Array.isArray(value)) throw invalidResponse(field);
  return value as T[];
}
