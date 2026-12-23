import { withParams } from "../../../shared/lib/searchParams.ts";
import { type NavigateOptions, useSearchParams } from "react-router-dom";
import { SORT_FIELDS, type UserListParams } from "../api/usersApi.ts";

type SortKey = UserListParams["sortBy"];

const toSortKey = (value: string | null) =>
  value && Object.hasOwn(SORT_FIELDS, value) ? (value as SortKey) : undefined;
const PAGE_SIZE = 10;

/** Keeps the list's page and sorting in the URL, ignoring invalid values. */
export function useUserListParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page"));
  const params: UserListParams = {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    limit: PAGE_SIZE,
    sortBy: toSortKey(searchParams.get("sortBy")) ?? "id",
    sortOrder: searchParams.get("sortOrder") === "desc" ? "desc" : "asc",
  };

  const setParams = (
    updates: Partial<UserListParams>,
    options?: NavigateOptions,
  ) =>
    setSearchParams((current) => withParams(current, updates), {
      preventScrollReset: true,
      ...options,
    });

  const toggleSort = (key: string) => {
    const sortBy = toSortKey(key);
    if (!sortBy) return;
    const isReversing = sortBy === params.sortBy && params.sortOrder === "asc";
    setParams({
      sortBy,
      sortOrder: isReversing ? "desc" : "asc",
      page: 1,
    });
  };

  return { params, setParams, toggleSort };
}
