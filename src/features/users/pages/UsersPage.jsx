import { useEffect } from "react";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.js";
import Alert from "../../../shared/ui/Alert.jsx";
import Page from "../../../shared/ui/Page.jsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.jsx";
import UsersTable from "../components/UsersTable.jsx";
import { useUserListParams } from "../hooks/useUserListParams.js";
import { useUsers } from "../hooks/useUsers.js";

function UsersPage() {
  const { params, setParams, toggleSort } = useUserListParams();
  const usersQuery = useUsers(params);
  const [notice, setNotice] = useFlashNotice();

  const lastPage = usersQuery.isPlaceholderData
    ? undefined
    : usersQuery.data && Math.max(usersQuery.data.pagination.totalPages, 1);
  const isPastLastPage = lastPage !== undefined && params.page > lastPage;
  useEffect(() => {
    if (isPastLastPage) setParams({ page: lastPage }, { replace: true });
  });

  const handleSort = (key) => {
    setNotice("");
    toggleSort(key);
  };
  const handlePageChange = (page) => {
    setNotice("");
    setParams({ page });
  };

  return (
    <Page title="Users">
      {notice && (
        <Alert tone="success" className="mb-5">
          {notice}
        </Alert>
      )}
      <QueryBoundary query={usersQuery} loadingLabel="Loading users…">
        {({ users, pagination }) => (
          <UsersTable
            users={users}
            pagination={pagination}
            params={params}
            onSort={handleSort}
            onPageChange={handlePageChange}
          />
        )}
      </QueryBoundary>
    </Page>
  );
}

export default UsersPage;
