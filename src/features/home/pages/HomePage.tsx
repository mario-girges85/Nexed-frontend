import SessionUnreachable from "../../auth/components/SessionUnreachable.tsx";
import MessagePanel from "../../../shared/ui/MessagePanel.tsx";
import { APP_NAME } from "../../../shared/brand.ts";
import { can } from "../../auth/permissions.ts";
import { PATHS } from "../../../shared/paths.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import LinkButton from "../../../shared/ui/LinkButton.tsx";
import LoadingState from "../../../shared/ui/LoadingState.tsx";
import Page from "../../../shared/ui/Page.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import { useAuth } from "../../auth/hooks/useAuth.ts";
import { useCurrentUser } from "../../auth/hooks/useCurrentUser.ts";
import AccountDetails from "../components/AccountDetails.tsx";
import AssignedCourses from "../components/AssignedCourses.tsx";

function Account() {
  const userQuery = useCurrentUser();
  return (
    <QueryBoundary query={userQuery} loadingLabel={t("Loading your account…")}>
      {(user) => (
        <AccountDetails user={user}>
          {can(user, "courses.teach") && (
            <AssignedCourses courses={user.assignedCourses} />
          )}
        </AccountDetails>
      )}
    </QueryBoundary>
  );
}

function Welcome() {
  return (
    <MessagePanel
      eyebrow={APP_NAME}
      title={t("Welcome to your learning space")}
      message={t("Log in to see your account details.")}
      action={
        <LinkButton to={PATHS.login} variant="primary">
          {t("Log in")}
        </LinkButton>
      }
    />
  );
}

function HomeContent() {
  const { status } = useAuth();
  switch (status) {
    case "authenticated":
      return <Account />;
    case "restoring":
      return <LoadingState label={t("Loading your account…")} />;
    case "unreachable":
      return <SessionUnreachable />;
    default:
      return <Welcome />;
  }
}

function HomePage() {
  return (
    <Page width="medium">
      <HomeContent />
    </Page>
  );
}

export default HomePage;
