import Button from "./Button.jsx";

function Pagination({ page, totalPages, onPageChange, className = "" }) {
  return (
    <nav
      aria-label="Pagination"
      className={`flex flex-col gap-3 text-sm text-blue-gray-900 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <span>
        Page {page} of {totalPages}
      </span>
      <div className="flex gap-2">
        <Button
          variant="outlined"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <Button
          variant="outlined"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}

export default Pagination;
