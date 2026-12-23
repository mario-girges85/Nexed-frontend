import SessionUnreachable from "./SessionUnreachable.tsx";
import { PATHS } from "../../../shared/paths.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import Alert from "../../../shared/ui/Alert.tsx";
import LoadingState from "../../../shared/ui/LoadingState.tsx";
import Page from "../../../shared/ui/Page.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import { useAuth } from "../hooks/useAuth.ts";
import { useCurrentUser } from "../hooks/useCurrentUser.ts";
import { type Action, can } from "../permissions.ts";

interface RequireAccessProps {
  action?: Action;
}

/** Layout route that requires a session and, with `action`, a permission. */
function RequireAccess({ action }: RequireAccessProps) {
  const { status } = useAuth();
  const userQuery = useCurrentUser();
  const location = useLocation();

  if (status === "anonymous") {
    return <Navigate to={PATHS.login} replace state={{ from: location }} />;
  }
  if (status === "restoring") {
    return (
      <Page>
        <LoadingState label={t("Checking your session…")} />
      </Page>
    );
  }
  if (status === "unreachable") {
    return (
      <Page>
        <SessionUnreachable />
      </Page>
    );
  }
  if (!action || can(userQuery.data, action)) return <Outlet />;

  return (
    <Page>
      <QueryBoundary
        query={userQuery}
        loadingLabel={t("Checking your access…")}
      >
        {() => (
          <Alert tone="error">
            {t("Your account does not have access to this page.")}
          </Alert>
        )}
      </QueryBoundary>
    </Page>
  );
}

export default RequireAccess;
