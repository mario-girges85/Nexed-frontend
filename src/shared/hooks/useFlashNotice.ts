import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Holds a page's success notice, starting with one passed through
 * `navigate(path, { state: { notice } })`. That one is removed from the history
 * entry so it does not come back on reload.
 */
export function useFlashNotice() {
  const { pathname, search, state } = useLocation();
  const navigate = useNavigate();
  const incomingNotice = (state as { notice?: string } | null)?.notice ?? "";
  const [notice, setNotice] = useState(incomingNotice);

  useEffect(() => {
    if (incomingNotice) {
      navigate({ pathname, search }, { replace: true, state: null });
    }
  }, [incomingNotice, navigate, pathname, search]);

  return [notice, setNotice] as const;
}
