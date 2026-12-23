import { t } from "../../../shared/i18n/i18n.ts";
import Alert from "../../../shared/ui/Alert.tsx";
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
          {user.role === "staff" && (
            <AssignedCourses courses={user.assignedCourses} />
          )}
        </AccountDetails>
      )}
    </QueryBoundary>
  );
}

function Welcome() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-800">
        Nexed Edu
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900">
        {t("Welcome to your learning space")}
      </h1>
      <p className="mb-6 mt-3 text-slate-600">
        {t("Log in to see your account details.")}
      </p>
      <LinkButton to="/login" variant="primary">
        {t("Log in")}
      </LinkButton>
    </section>
  );
}

function HomeContent() {
  const { status, retry } = useAuth();
  switch (status) {
    case "authenticated":
      return <Account />;
    case "restoring":
      return <LoadingState label={t("Loading your account…")} />;
    case "unreachable":
      return (
        <Alert tone="error" onRetry={retry}>
          {t("Could not reach the server to check your session.")}
        </Alert>
      );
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
