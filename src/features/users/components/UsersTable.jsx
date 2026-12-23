import { useUrlSearch } from "../../../shared/hooks/useUrlSearch.js";
import { matchesSearch } from "../../../shared/lib/matchesSearch.ts";
import { pluralize } from "../../../shared/lib/pluralize.ts";
import DataTable from "../../../shared/ui/DataTable.jsx";
import LinkButton from "../../../shared/ui/LinkButton.jsx";
import Card from "../../../shared/ui/Card.jsx";
import Heading from "../../../shared/ui/Heading.jsx";
import Pagination from "../../../shared/ui/Pagination.jsx";
import SearchField from "../../../shared/ui/SearchField.jsx";
import Tag from "../../../shared/ui/Tag.jsx";
import UserAvatar from "../../../shared/ui/UserAvatar.jsx";

const COLUMNS = [
  {
    key: "name",
    label: "Member",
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
    label: "Role",
    isSortable: true,
    render: ({ role }) => (
      <Tag color={role === "admin" ? "blue" : "neutral"}>
        {role || "Unknown"}
      </Tag>
    ),
  },
  {
    key: "phone",
    label: "Phone",
    isSortable: true,
    render: ({ phone }) => phone || "—",
  },
  { key: "id", label: "ID", isSortable: true, render: ({ id }) => `#${id}` },
];

function UsersTable({ users, pagination, params, onSort, onPageChange }) {
  const [search, setSearch] = useUrlSearch();
  const visibleUsers = users.filter(({ id, name, email, phone, role }) =>
    matchesSearch([id, name, email, phone, role], search),
  );

  return (
    <Card className="w-full">
      <div className="space-y-6 p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Heading as="h1" size="md">
              Users list
            </Heading>
            <p className="mt-1 leading-relaxed">
              See information about registered users
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <LinkButton to="/users/bulk-upload" variant="outlined">
              Bulk upload
            </LinkButton>
            <LinkButton to="/users/create">Add user</LinkButton>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm leading-relaxed">
            {pluralize(pagination.totalUsers, "user")}
          </p>
          <SearchField
            label="Search this page"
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
          users.length ? "No users match your search." : "No users found."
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
