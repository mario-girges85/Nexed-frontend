import { t } from "../../../shared/i18n/i18n.ts";
import { httpClient } from "../../../shared/api/client.ts";
import { expectArray, expectObject } from "../../../shared/api/expectField.ts";
import {
  type NewUser,
  type UserDto,
  toNewUserDto,
  toUser,
} from "./userAdapter.ts";

/** The API field behind each key the list can be sorted by. */
export const SORT_FIELDS = {
  name: "name",
  role: "role",
  phone: "phonenumber",
  id: "id",
} as const;

export interface UserListParams {
  page: number;
  limit: number;
  sortBy: keyof typeof SORT_FIELDS;
  sortOrder: "asc" | "desc";
}

interface Pagination {
  page: number;
  totalPages: number;
  totalUsers: number;
}

export interface BulkUploadReport {
  summary: {
    totalRows: number;
    sheetsProcessed: number;
    successfullyAdded: number;
    failedRows: number;
  };
  problematicRows?: { sheet: string; row: number; message: string }[];
  successfullyAddedUsers?: { sheet: string; row: number; user?: UserDto }[];
}

const BULK_UPLOAD_TIMEOUT_MS = 5 * 60_000;

export async function getCurrentUser(signal?: AbortSignal) {
  const payload = await httpClient.request("/user/me", {
    credentials: "include",
    signal,
    errorMessage: t("Unable to load your account details."),
  });
  return toUser(expectObject<UserDto>(payload, "userData"));
}

export async function getUsers(params: UserListParams, signal?: AbortSignal) {
  const payload = await httpClient.request<{
    pagination?: Partial<Pagination>;
  } | null>("/user/all-users", {
    query: { ...params, sortBy: SORT_FIELDS[params.sortBy] },
    signal,
    errorMessage: t("Unable to load users. Please try again."),
  });
  return {
    users: expectArray<UserDto>(payload, "userData").map(toUser),
    pagination: {
      page: params.page,
      totalPages: 1,
      totalUsers: 0,
      ...payload?.pagination,
    },
  };
}

export async function createUser(user: NewUser) {
  await httpClient.request("/user/signup", {
    method: "POST",
    json: toNewUserDto(user),
    errorMessage: t("Unable to create the user."),
  });
}

export function downloadBulkUsersTemplate() {
  return httpClient.request<Blob>("/init/bulkusersdownload", {
    responseType: "blob",
    errorMessage: t("Unable to download the user template."),
  });
}

export async function uploadBulkUsers(file: File) {
  const formData = new FormData();
  formData.append("bulk_upload_template", file);
  const report = await httpClient.request<BulkUploadReport>(
    "/init/bulkusersupload",
    {
      method: "POST",
      formData,
      timeoutMs: BULK_UPLOAD_TIMEOUT_MS,
      errorMessage: t("Unable to upload users."),
    },
  );
  expectObject(report, "summary");
  return report;
}
