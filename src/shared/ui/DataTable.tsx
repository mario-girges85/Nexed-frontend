import type { ReactNode } from "react";
import { ChevronUpDownIcon } from "@heroicons/react/24/outline";

const ARIA_SORT = { asc: "ascending", desc: "descending" } as const;

export interface Column<Row> {
  key: string;
  label: string;
  render: (row: Row) => ReactNode;
  isSortable?: boolean;
  className?: string;
}

interface Sort {
  key: string;
  order: "asc" | "desc";
}

interface SortButtonProps {
  column: { key: string; label: string };
  isActive: boolean;
  onSort?: (key: string) => void;
}

function SortButton({ column, isActive, onSort }: SortButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSort?.(column.key)}
      className="flex w-full items-center justify-between gap-2 text-start font-medium"
    >
      {column.label}
      <ChevronUpDownIcon
        className={`h-4 w-4 ${isActive ? "text-blue-gray-900" : "text-blue-gray-400"}`}
      />
    </button>
  );
}

interface DataTableProps<Row> {
  columns: Column<Row>[];
  rows: Row[];
  emptyMessage: string;
  sort?: Sort;
  onSort?: (key: string) => void;
}

/** Columns render themselves, so a new one never requires a change here. */
function DataTable<Row extends { id: number }>({
  columns,
  rows,
  emptyMessage,
  sort,
  onSort,
}: DataTableProps<Row>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] table-auto text-start text-sm text-blue-gray-900">
        <thead>
          <tr className="border-y border-blue-gray-100 bg-blue-gray-50/50 text-blue-gray-700">
            {columns.map((column) => {
              const isActive = sort?.key === column.key;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={
                    sort && isActive ? ARIA_SORT[sort.order] : undefined
                  }
                  className={`p-4 font-medium ${column.className ?? ""}`}
                >
                  {column.isSortable ? (
                    <SortButton
                      column={column}
                      isActive={isActive}
                      onSort={onSort}
                    />
                  ) : (
                    column.label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-blue-gray-50">
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`p-4 ${column.className ?? ""}`}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={columns.length}
                className="p-10 text-center text-blue-gray-500"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
