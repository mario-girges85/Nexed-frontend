import { useState } from "react";
import { matchesSearch } from "../../../shared/lib/matchesSearch.ts";
import { pluralize } from "../../../shared/lib/pluralize.ts";
import DataTable from "../../../shared/ui/DataTable.jsx";
import LinkButton from "../../../shared/ui/LinkButton.jsx";
import { Button, Card, Chip, Typography } from "../../../shared/ui/material.js";
import SearchField from "../../../shared/ui/SearchField.jsx";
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
      <Chip
        variant="ghost"
        size="sm"
        value={role || "Unknown"}
        color={role === "admin" ? "blue" : "blue-gray"}
        className="w-max capitalize"
      />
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
  const [search, setSearch] = useState("");
  const visibleUsers = users.filter(({ id, name, email, phone, role }) =>
    matchesSearch([id, name, email, phone, role], search),
  );

  return (
    <Card className="w-full">
      <div className="space-y-6 p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Typography as="h1" variant="h5" color="blue-gray">
              Users list
            </Typography>
            <Typography color="gray" className="mt-1 font-normal">
              See information about registered users
            </Typography>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <LinkButton to="/users/bulk-upload" variant="outlined">
              Bulk upload
            </LinkButton>
            <LinkButton to="/users/create">Add user</LinkButton>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Typography color="gray" className="text-sm font-normal">
            {pluralize(pagination.totalUsers, "user")}
          </Typography>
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
      <nav
        aria-label="Pagination"
        className="flex flex-col gap-3 border-t border-blue-gray-50 p-4 text-sm text-blue-gray-900 sm:flex-row sm:items-center sm:justify-between"
      >
        <span>
          Page {params.page} of {Math.max(pagination.totalPages, 1)}
        </span>
        <div className="flex gap-2">
          <Button
            variant="outlined"
            size="sm"
            disabled={params.page <= 1}
            onClick={() => onPageChange(params.page - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outlined"
            size="sm"
            disabled={params.page >= pagination.totalPages}
            onClick={() => onPageChange(params.page + 1)}
          >
            Next
          </Button>
        </div>
      </nav>
    </Card>
  );
}

export default UsersTable;
