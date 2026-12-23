import { PATHS } from "../../../shared/paths.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import LoadingState from "../../../shared/ui/LoadingState.tsx";
import Page from "../../../shared/ui/Page.tsx";
import { useAuth } from "../hooks/useAuth.ts";

/** Signing out is a navigation, so unsaved forms can ask before it happens. */
function LogoutPage() {
  const { status, logout } = useAuth();

  useEffect(() => {
    if (status === "authenticated") logout();
  }, [status, logout]);

  if (status === "anonymous" || status === "unreachable")
    return <Navigate to={PATHS.login} replace />;
  return (
    <Page title={t("Signing out")}>
      <LoadingState label={t("Signing out…")} />
    </Page>
  );
}

export default LogoutPage;
