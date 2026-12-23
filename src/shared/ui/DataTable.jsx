import { ChevronUpDownIcon } from "@heroicons/react/24/outline";

const ARIA_SORT = { asc: "ascending", desc: "descending" };

function SortButton({ column, isActive, onSort }) {
  return (
    <button
      type="button"
      onClick={() => onSort(column.key)}
      className="flex w-full items-center justify-between gap-2 text-left font-medium"
    >
      {column.label}
      <ChevronUpDownIcon
        className={`h-4 w-4 ${isActive ? "text-blue-gray-900" : "text-blue-gray-400"}`}
      />
    </button>
  );
}

/**
 * Columns are `{ key, label, render(row), isSortable, className }`, so a new
 * column never requires a change here.
 */
function DataTable({ columns, rows, emptyMessage, sort, onSort }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] table-auto text-left text-sm text-blue-gray-900">
        <thead>
          <tr className="border-y border-blue-gray-100 bg-blue-gray-50/50 text-blue-gray-700">
            {columns.map((column) => {
              const isActive = sort?.key === column.key;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={isActive ? ARIA_SORT[sort.order] : undefined}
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
