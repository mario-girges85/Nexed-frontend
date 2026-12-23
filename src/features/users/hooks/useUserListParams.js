import { useSearchParams } from "react-router-dom";

const SORT_KEYS = ["name", "role", "phone", "id"];
const PAGE_SIZE = 10;

/** Keeps the list's page and sorting in the URL, ignoring invalid values. */
export function useUserListParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page"));
  const sortBy = searchParams.get("sortBy");
  const params = {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    limit: PAGE_SIZE,
    sortBy: SORT_KEYS.includes(sortBy) ? sortBy : "id",
    sortOrder: searchParams.get("sortOrder") === "desc" ? "desc" : "asc",
  };

  const setParams = (updates, options) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        Object.entries(updates).forEach(([key, value]) =>
          next.set(key, String(value)),
        );
        return next;
      },
      { preventScrollReset: true, ...options },
    );

  const toggleSort = (key) => {
    const isReversing = key === params.sortBy && params.sortOrder === "asc";
    setParams({
      sortBy: key,
      sortOrder: isReversing ? "desc" : "asc",
      page: 1,
    });
  };

  return { params, setParams, toggleSort };
}
