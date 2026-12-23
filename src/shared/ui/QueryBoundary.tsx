import { t } from "../i18n/i18n.ts";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";
import Alert from "./Alert.tsx";
import LoadingState from "./LoadingState.tsx";

interface QueryBoundaryProps<T> {
  query: UseQueryResult<T>;
  loadingLabel?: string;
  children: (data: T) => ReactNode;
}

/** Renders exactly one of loading, error or content for a query result. */
function QueryBoundary<T>({
  query,
  loadingLabel,
  children,
}: QueryBoundaryProps<T>) {
  if (query.isPending) return <LoadingState label={loadingLabel} />;
  if (query.isLoadingError) {
    return (
      <Alert tone="error" onRetry={() => query.refetch()}>
        {query.error.message}
      </Alert>
    );
  }
  return (
    <>
      {query.isRefetchError && (
        <Alert tone="error" className="mb-4" onRetry={() => query.refetch()}>
          {t("This may be out of date. {reason}", {
            reason: query.error.message,
          })}
        </Alert>
      )}
      {children(query.data)}
    </>
  );
}

export default QueryBoundary;
