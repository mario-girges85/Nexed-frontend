import { useEffect } from "react";
import { useBlocker } from "react-router-dom";
import ConfirmDialog from "./ConfirmDialog.jsx";

/** While `isDirty`, asks before leaving the page or closing the tab. */
function UnsavedChangesGuard({ isDirty }) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (!isDirty) return undefined;
    // The browser shows its own message for reloads and closed tabs.
    const askBeforeUnload = (event) => event.preventDefault();
    window.addEventListener("beforeunload", askBeforeUnload);
    return () => window.removeEventListener("beforeunload", askBeforeUnload);
  }, [isDirty]);

  if (blocker.state !== "blocked") return null;
  return (
    <ConfirmDialog
      title="Leave without saving?"
      message="Your changes on this page will be lost."
      confirmLabel="Leave page"
      cancelLabel="Keep editing"
      onConfirm={() => blocker.proceed()}
      onCancel={() => blocker.reset()}
    />
  );
}

export default UnsavedChangesGuard;
