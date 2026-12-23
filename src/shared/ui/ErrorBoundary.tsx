import { Component, type ErrorInfo, type ReactNode } from "react";
import Page from "./Page.tsx";
import Button from "./Button.tsx";

class ErrorBoundary extends Component<{ children: ReactNode }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <Page title="Something went wrong" width="narrow">
        <div role="alert" className="rounded-2xl bg-white p-8 shadow-xs">
          <h1 className="text-xl font-semibold text-slate-900">
            Something went wrong
          </h1>
          <p className="mb-6 mt-2 text-slate-600">
            This page could not be shown. Reloading usually fixes it.
          </p>
          <Button onClick={() => window.location.reload()}>Reload page</Button>
        </div>
      </Page>
    );
  }
}

export default ErrorBoundary;
