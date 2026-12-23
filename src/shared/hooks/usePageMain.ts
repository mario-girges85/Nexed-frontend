import { APP_NAME } from "../brand.ts";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Sets the document title and returns props for the page's <main>, which takes
 * focus after a navigation so screen readers announce the new page.
 */
export function usePageMain(title?: string) {
  const ref = useRef<HTMLElement>(null);
  // The router's key for the page that was opened first.
  const isFirstPage = useLocation().key === "default";

  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME;
  }, [title]);

  useEffect(() => {
    const main = ref.current;
    if (!isFirstPage && main && !main.contains(document.activeElement)) {
      main.focus({ preventScroll: true });
    }
    // Only when the page appears, not when its address parameters change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, tabIndex: -1, "aria-label": title };
}
