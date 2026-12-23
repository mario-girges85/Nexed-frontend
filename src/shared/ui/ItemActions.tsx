import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { t } from "../i18n/i18n.ts";
import Button from "./Button.tsx";

interface ItemActionsProps {
  /** Names the item for screen readers. */
  name: string;
  /** Shows only the icons on small screens. */
  isCompact?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

/** An item's edit and delete buttons; each needs its handler to appear. */
function ItemActions({ name, isCompact, onEdit, onDelete }: ItemActionsProps) {
  const size = isCompact ? "compact" : "sm";
  const labelClass = isCompact ? "hidden sm:inline" : undefined;
  return (
    <>
      {onEdit && (
        <Button
          variant="text"
          size={size}
          aria-label={t("Edit {name}", { name })}
          onClick={onEdit}
          className="flex items-center gap-1"
        >
          <PencilSquareIcon className="h-4 w-4" />
          <span className={labelClass}>{t("Edit")}</span>
        </Button>
      )}
      {onDelete && (
        <Button
          variant="text"
          color="red"
          size={size}
          aria-label={t("Delete {name}", { name })}
          onClick={onDelete}
          className="flex items-center gap-1"
        >
          <TrashIcon className="h-4 w-4" />
          <span className={labelClass}>{t("Delete")}</span>
        </Button>
      )}
    </>
  );
}

export default ItemActions;
