import { useState } from "react";
import {
  AcademicCapIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { matchesSearch } from "../../../shared/lib/matchesSearch.ts";
import { pluralize } from "../../../shared/lib/pluralize.ts";
import DataTable from "../../../shared/ui/DataTable.jsx";
import { Button, Card, Chip, Typography } from "../../../shared/ui/material.js";
import SearchField from "../../../shared/ui/SearchField.jsx";

function MajorSummary({ major }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
        <AcademicCapIcon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="font-medium">{major.name}</p>
        <p className="mt-1 max-w-xl text-gray-700">
          {major.description || "No description"}
        </p>
      </div>
    </div>
  );
}

function RowActions({ major, onEdit, onDelete }) {
  return (
    <div className="flex justify-end gap-1">
      <Button
        variant="text"
        size="sm"
        aria-label={`Edit ${major.name}`}
        onClick={() => onEdit(major)}
        className="flex items-center gap-1 px-2"
      >
        <PencilSquareIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Edit</span>
      </Button>
      <Button
        variant="text"
        color="red"
        size="sm"
        aria-label={`Delete ${major.name}`}
        onClick={() => onDelete(major)}
        className="flex items-center gap-1 px-2"
      >
        <TrashIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Delete</span>
      </Button>
    </div>
  );
}

function MajorsTable({ majors, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const visibleMajors = majors.filter(({ id, name, type, description }) =>
    matchesSearch([id, name, type, description], search),
  );

  const columns = [
    {
      key: "name",
      label: "Major",
      render: (major) => <MajorSummary major={major} />,
    },
    {
      key: "type",
      label: "Program type",
      render: ({ type }) => (
        <Chip
          variant="ghost"
          size="sm"
          value={type || "Unknown"}
          color={type === "credit" ? "purple" : "blue"}
          className="w-max capitalize"
        />
      ),
    },
    { key: "id", label: "ID", render: ({ id }) => `#${id}` },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (major) => (
        <RowActions major={major} onEdit={onEdit} onDelete={onDelete} />
      ),
    },
  ];

  return (
    <Card className="w-full">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <Typography as="h2" variant="h5" color="blue-gray">
            All majors
          </Typography>
          <Typography color="gray" className="mt-1 text-sm font-normal">
            {pluralize(majors.length, "major")}
          </Typography>
        </div>
        <SearchField
          label="Search majors"
          value={search}
          onChange={setSearch}
        />
      </div>
      <DataTable
        columns={columns}
        rows={visibleMajors}
        emptyMessage={
          majors.length
            ? "No majors match your search."
            : "No majors have been added yet."
        }
      />
    </Card>
  );
}

export default MajorsTable;
