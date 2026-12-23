import Alert from "../../../shared/ui/Alert.jsx";
import LinkButton from "../../../shared/ui/LinkButton.jsx";
import LoadingState from "../../../shared/ui/LoadingState.jsx";
import Page from "../../../shared/ui/Page.jsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.jsx";
import { useAuth } from "../../auth/hooks/useAuth.js";
import { useCurrentUser } from "../../auth/hooks/useCurrentUser.js";
import AccountDetails from "../components/AccountDetails.jsx";
import AssignedCourses from "../components/AssignedCourses.jsx";

function Account() {
  const userQuery = useCurrentUser();
  return (
    <QueryBoundary query={userQuery} loadingLabel="Loading your account…">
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
        Welcome to your learning space
      </h1>
      <p className="mb-6 mt-3 text-slate-600">
        Log in to see your account details.
      </p>
      <LinkButton to="/login" variant="primary">
        Log in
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
      return <LoadingState label="Loading your account…" />;
    case "unreachable":
      return (
        <Alert tone="error" onRetry={retry}>
          Could not reach the server to check your session.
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
