import { t } from "../../../shared/i18n/i18n.ts";
import { useEffect } from "react";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import Page from "../../../shared/ui/Page.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import UsersTable from "../components/UsersTable.tsx";
import { useUserListParams } from "../hooks/useUserListParams.ts";
import { useUsers } from "../hooks/useUsers.ts";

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

  const handleSort = (key: string) => {
    setNotice("");
    toggleSort(key);
  };
  const handlePageChange = (page: number) => {
    setNotice("");
    setParams({ page });
  };

  return (
    <Page title={t("Users")}>
      {notice && (
        <Alert tone="success" className="mb-5">
          {notice}
        </Alert>
      )}
      <QueryBoundary query={usersQuery} loadingLabel={t("Loading users…")}>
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
