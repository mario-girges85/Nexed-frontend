import { t } from "../i18n/i18n.ts";
import { useEffect } from "react";
import { useBlocker } from "react-router-dom";
import DiscardChangesDialog from "./DiscardChangesDialog.tsx";

interface UnsavedChangesGuardProps {
  isDirty: boolean;
  onDirtyChange?: (isDirty: boolean) => void;
}

/**
 * While `isDirty`, asks before leaving the page or closing the tab.
 * `onDirtyChange` lets the page ask before it replaces the form itself.
 */
function UnsavedChangesGuard({
  isDirty,
  onDirtyChange,
}: UnsavedChangesGuardProps) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    onDirtyChange?.(isDirty);
    return () => onDirtyChange?.(false);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    if (!isDirty) return undefined;
    // The browser shows its own message for reloads and closed tabs.
    const askBeforeUnload = (event: BeforeUnloadEvent) =>
      event.preventDefault();
    window.addEventListener("beforeunload", askBeforeUnload);
    return () => window.removeEventListener("beforeunload", askBeforeUnload);
  }, [isDirty]);

  if (blocker.state !== "blocked") return null;
  return (
    <DiscardChangesDialog
      title={t("Leave without saving?")}
      confirmLabel={t("Leave page")}
      onConfirm={() => blocker.proceed()}
      onCancel={() => blocker.reset()}
    />
  );
}

export default UnsavedChangesGuard;
