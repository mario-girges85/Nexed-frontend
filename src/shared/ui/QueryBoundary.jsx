import Alert from "./Alert.jsx";
import LoadingState from "./LoadingState.jsx";

/** Renders exactly one of loading, error or content for a query result. */
function QueryBoundary({ query, loadingLabel, children }) {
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
          This may be out of date. {query.error.message}
        </Alert>
      )}
      {children(query.data)}
    </>
  );
}

export default QueryBoundary;
