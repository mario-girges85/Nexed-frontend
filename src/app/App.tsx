import { Suspense, useEffect } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import { session } from "../features/auth/api/authApi.ts";
import ErrorBoundary from "../shared/ui/ErrorBoundary.tsx";
import LoadingState from "../shared/ui/LoadingState.tsx";
import Page from "../shared/ui/Page.tsx";
import AppNavbar from "./navigation/AppNavbar.tsx";
import AppRoutes from "./routes.tsx";

function AppLayout() {
  const { pathname } = useLocation();
  return (
    <>
      <ScrollRestoration />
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

// A data router is needed to block navigation away from unsaved forms.
const router = createBrowserRouter([{ path: "*", element: <AppLayout /> }]);

function App() {
  useEffect(() => {
    session.restore();
  }, []);

  return <RouterProvider router={router} />;
}

export default App;
