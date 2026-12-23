import SubjectIcon from "../../../shared/ui/SubjectIcon.tsx";
import ItemActions from "../../../shared/ui/ItemActions.tsx";
import { MAJOR_TYPE_LABELS } from "../majorTypes.ts";
import { getLabel } from "../../../shared/lib/labels.ts";
import { formatCount, t } from "../../../shared/i18n/i18n.ts";
import type { Major } from "../api/majorAdapter.ts";
import { useSearchableList } from "../../../shared/hooks/useSearchableList.ts";
import DataTable, { type Column } from "../../../shared/ui/DataTable.tsx";
import Card from "../../../shared/ui/Card.tsx";
import Heading from "../../../shared/ui/Heading.tsx";
import Pagination from "../../../shared/ui/Pagination.tsx";
import SearchField from "../../../shared/ui/SearchField.tsx";
import Tag from "../../../shared/ui/Tag.tsx";

const getSearchValues = ({ id, name, type, description }: Major) => [
  id,
  name,
  type,
  getLabel(MAJOR_TYPE_LABELS, type),
  description,
];

interface MajorSummaryProps {
  major: Major;
}

function MajorSummary({ major }: MajorSummaryProps) {
  return (
    <div className="flex items-start gap-3">
      <SubjectIcon size="sm" />
      <div className="min-w-0">
        <p className="wrap-anywhere font-medium">{major.name}</p>
        <p className="mt-1 max-w-xl text-gray-700 wrap-anywhere">
          {major.description || t("No description")}
        </p>
      </div>
    </div>
  );
}

interface MajorsTableProps {
  majors: Major[];
  onEdit: (major: Major) => void;
  onDelete: (major: Major) => void;
}

function MajorsTable({ majors, onEdit, onDelete }: MajorsTableProps) {
  const list = useSearchableList(majors, getSearchValues);

  const columns: Column<Major>[] = [
    {
      key: "name",
      label: t("Major"),
      render: (major) => <MajorSummary major={major} />,
    },
    {
      key: "type",
      label: t("Program type"),
      render: ({ type }) => (
        <Tag color={type === "credit" ? "purple" : "blue"}>
          {getLabel(MAJOR_TYPE_LABELS, type)}
        </Tag>
      ),
    },
    { key: "id", label: t("ID"), render: ({ id }) => `#${id}` },
    {
      key: "actions",
      label: t("Actions"),
      className: "text-end",
      render: (major) => (
        <div className="flex justify-end gap-1">
          <ItemActions
            name={major.name}
            isCompact
            onEdit={() => onEdit(major)}
            onDelete={() => onDelete(major)}
          />
        </div>
      ),
    },
  ];

  return (
    <Card className="w-full">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <Heading as="h2" size="md">
            {t("All majors")}
          </Heading>
          <p className="mt-1 text-sm leading-relaxed">
            {formatCount(majors.length, "major")}
          </p>
        </div>
        <SearchField
          label={t("Search majors")}
          value={list.search}
          onChange={list.setSearch}
        />
      </div>
      <DataTable
        columns={columns}
        rows={list.visibleItems}
        emptyMessage={
          majors.length
            ? t("No majors match your search.")
            : t("No majors have been added yet.")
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
