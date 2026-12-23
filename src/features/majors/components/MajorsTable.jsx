import {
  AcademicCapIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useSearchableList } from "../../../shared/hooks/useSearchableList.js";
import { pluralize } from "../../../shared/lib/pluralize.ts";
import DataTable from "../../../shared/ui/DataTable.jsx";
import Button from "../../../shared/ui/Button.jsx";
import Card from "../../../shared/ui/Card.jsx";
import Heading from "../../../shared/ui/Heading.jsx";
import Pagination from "../../../shared/ui/Pagination.jsx";
import SearchField from "../../../shared/ui/SearchField.jsx";
import Tag from "../../../shared/ui/Tag.jsx";

const getSearchValues = ({ id, name, type, description }) => [
  id,
  name,
  type,
  description,
];

function MajorSummary({ major }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-800">
        <AcademicCapIcon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="wrap-anywhere font-medium">{major.name}</p>
        <p className="mt-1 max-w-xl text-gray-700 wrap-anywhere">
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
        size="compact"
        aria-label={`Edit ${major.name}`}
        onClick={() => onEdit(major)}
        className="flex items-center gap-1"
      >
        <PencilSquareIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Edit</span>
      </Button>
      <Button
        variant="text"
        color="red"
        size="compact"
        aria-label={`Delete ${major.name}`}
        onClick={() => onDelete(major)}
        className="flex items-center gap-1"
      >
        <TrashIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Delete</span>
      </Button>
    </div>
  );
}

function MajorsTable({ majors, onEdit, onDelete }) {
  const list = useSearchableList(majors, getSearchValues);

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
        <Tag color={type === "credit" ? "purple" : "blue"}>
          {type || "Unknown"}
        </Tag>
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
          <Heading as="h2" size="md">
            All majors
          </Heading>
          <p className="mt-1 text-sm leading-relaxed">
            {pluralize(majors.length, "major")}
          </p>
        </div>
        <SearchField
          label="Search majors"
          value={list.search}
          onChange={list.setSearch}
        />
      </div>
      <DataTable
        columns={columns}
        rows={list.visibleItems}
        emptyMessage={
          majors.length
            ? "No majors match your search."
            : "No majors have been added yet."
        }
      />
      {list.totalPages > 1 && (
        <Pagination
          page={list.page}
          totalPages={list.totalPages}
          onPageChange={list.setPage}
          className="border-t border-blue-gray-50 p-4"
        />
      )}
    </Card>
  );
}

export default MajorsTable;
