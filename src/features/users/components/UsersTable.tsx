import { ROLE_LABELS } from "../../auth/permissions.ts";
import { getLabel } from "../../../shared/lib/labels.ts";
import { PATHS } from "../../../shared/paths.ts";
import { formatCount, t } from "../../../shared/i18n/i18n.ts";
import type { User } from "../api/userAdapter.ts";
import type { UserListParams } from "../api/usersApi.ts";
import { useUrlSearch } from "../../../shared/hooks/useUrlSearch.ts";
import { matchesSearch } from "../../../shared/lib/matchesSearch.ts";
import DataTable, { type Column } from "../../../shared/ui/DataTable.tsx";
import LinkButton from "../../../shared/ui/LinkButton.tsx";
import Card from "../../../shared/ui/Card.tsx";
import Heading from "../../../shared/ui/Heading.tsx";
import Pagination from "../../../shared/ui/Pagination.tsx";
import SearchField from "../../../shared/ui/SearchField.tsx";
import Tag from "../../../shared/ui/Tag.tsx";
import UserAvatar from "../../../shared/ui/UserAvatar.tsx";

const COLUMNS: Column<User>[] = [
  {
    key: "name",
    label: t("Member"),
    isSortable: true,
    render: ({ name, email, avatarUrl }) => (
      <div className="flex items-center gap-3">
        <UserAvatar name={name} imageUrl={avatarUrl} />
        <div className="min-w-0">
          <p>{name || "—"}</p>
          <p className="truncate opacity-70">{email || "—"}</p>
        </div>
      </div>
    ),
  },
  {
    key: "role",
    label: t("Role"),
    isSortable: true,
    render: ({ role }) => (
      <Tag color={role === "admin" ? "blue" : "neutral"}>
        {getLabel(ROLE_LABELS, role)}
      </Tag>
    ),
  },
  {
    key: "phone",
    label: t("Phone"),
    isSortable: true,
    render: ({ phone }) => phone || "—",
  },
  { key: "id", label: t("ID"), isSortable: true, render: ({ id }) => `#${id}` },
];

interface UsersTableProps {
  users: User[];
  pagination: { totalPages: number; totalUsers: number };
  params: UserListParams;
  onSort: (key: string) => void;
  onPageChange: (page: number) => void;
}

function UsersTable({
  users,
  pagination,
  params,
  onSort,
  onPageChange,
}: UsersTableProps) {
  const [search, setSearch] = useUrlSearch();
  const visibleUsers = users.filter(({ id, name, email, phone, role }) =>
    matchesSearch(
      [id, name, email, phone, role, getLabel(ROLE_LABELS, role)],
      search,
    ),
  );

  return (
    <Card className="w-full">
      <div className="space-y-6 p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Heading as="h1" size="md">
              {t("Users list")}
            </Heading>
            <p className="mt-1 leading-relaxed">
              {t("See information about registered users")}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <LinkButton to={PATHS.bulkUsers} variant="outlined">
              {t("Bulk upload")}
            </LinkButton>
            <LinkButton to={PATHS.createUser}>{t("Add user")}</LinkButton>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm leading-relaxed">
            {formatCount(pagination.totalUsers, "user")}
          </p>
          <SearchField
            label={t("Search this page")}
            value={search}
            onChange={setSearch}
          />
        </div>
      </div>
      <DataTable
        columns={COLUMNS}
        rows={visibleUsers}
        sort={{ key: params.sortBy, order: params.sortOrder }}
        onSort={onSort}
        emptyMessage={
          users.length ? t("No users match your search.") : t("No users found.")
        }
      />
      <Pagination
        page={params.page}
        totalPages={Math.max(pagination.totalPages, 1)}
        onPageChange={onPageChange}
        className="border-t border-blue-gray-50 p-4"
      />
    </Card>
  );
}

export default UsersTable;
