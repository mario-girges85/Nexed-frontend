import { useSearchParams } from "react-router-dom";
import { matchesSearch } from "../lib/matchesSearch.ts";
import { useUrlSearch } from "./useUrlSearch.ts";

const PAGE_SIZE = 24;

/** Searches and pages a list that is already loaded, keeping both in the URL. */
export function useSearchableList<T>(
  items: T[],
  getSearchValues: (item: T) => unknown[],
) {
  const [search, setSearch] = useUrlSearch({ resetsPage: true });
  const [searchParams, setSearchParams] = useSearchParams();

  const matches = search
    ? items.filter((item) => matchesSearch(getSearchValues(item), search))
    : items;
  const totalPages = Math.max(Math.ceil(matches.length / PAGE_SIZE), 1);
  const requestedPage = Math.trunc(Number(searchParams.get("page"))) || 1;
  const page = Math.min(Math.max(requestedPage, 1), totalPages);

  const setPage = (nextPage: number) =>
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set("page", String(nextPage));
      return next;
    });

  return {
    search,
    setSearch,
    page,
    setPage,
    totalPages,
    visibleItems: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  };
}
