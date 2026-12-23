import { useState } from "react";
import {
  useLocation,
  useNavigationType,
  useSearchParams,
} from "react-router-dom";

/** Keeps a list's search text in the URL, so going back restores it. */
export function useUrlSearch({ resetsPage = false } = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigationType = useNavigationType();
  const { key } = useLocation();
  const urlSearch = searchParams.get("search") ?? "";

  // The router updates the URL too late for a controlled input, so the text is
  // also kept here. Only real navigations, not our own typing, overwrite it.
  const [search, setSearch] = useState(urlSearch);
  const [seenKey, setSeenKey] = useState(key);
  if (key !== seenKey) {
    setSeenKey(key);
    if (navigationType !== "REPLACE") setSearch(urlSearch);
  }

  const updateSearch = (value: string) => {
    setSearch(value);
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set("search", value);
        else next.delete("search");
        if (resetsPage) next.delete("page");
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  return [search, updateSearch] as const;
}
