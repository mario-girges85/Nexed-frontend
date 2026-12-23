import { t } from "../i18n/i18n.ts";
import Button from "./Button.tsx";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

function Pagination({
  page,
  totalPages,
  onPageChange,
  className = "",
}: PaginationProps) {
  return (
    <nav
      aria-label={t("Pagination")}
      className={`flex flex-col gap-3 text-sm text-blue-gray-900 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <span>{t("Page {page} of {totalPages}", { page, totalPages })}</span>
      <div className="flex gap-2">
        <Button
          variant="outlined"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          {t("Previous")}
        </Button>
        <Button
          variant="outlined"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          {t("Next")}
        </Button>
      </div>
    </nav>
  );
}

export default Pagination;
