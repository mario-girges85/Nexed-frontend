import { Suspense, useEffect } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import { session } from "../features/auth/api/authApi.ts";
import ErrorBoundary from "../shared/ui/ErrorBoundary.jsx";
import LoadingState from "../shared/ui/LoadingState.jsx";
import Page from "../shared/ui/Page.jsx";
import AppNavbar from "./navigation/AppNavbar.jsx";
import AppRoutes from "./routes.jsx";

function AppLayout() {
  const { pathname } = useLocation();
  return (
    <>
      <AppNavbar />
      {/* The key lets users leave a broken page by navigating elsewhere. */}
      <ErrorBoundary key={pathname}>
        <Suspense
          fallback={
            <Page>
              <LoadingState />
            </Page>
          }
        >
          <AppRoutes />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

function App() {
  useEffect(() => {
    session.restore();
  }, []);

  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
