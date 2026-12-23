import {
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { IconType } from "./types.ts";

const ALIGNMENTS = { start: "left-0", end: "right-0" };

const ITEM =
  "flex w-full select-none items-center gap-2 rounded-md px-3 pb-2 pt-[9px] text-start leading-tight outline-hidden transition-all disabled:cursor-not-allowed disabled:opacity-50";
const ITEM_TONES = {
  neutral:
    "enabled:hover:bg-blue-gray-50/80 enabled:hover:text-blue-gray-900 focus:bg-blue-gray-50/80 focus:text-blue-gray-900",
  danger:
    "text-red-700 enabled:hover:bg-red-500/10 focus:bg-red-500/10 focus:text-red-700",
};

function findNextItem(items: HTMLElement[], key: string) {
  const current = items.findIndex((item) => item === document.activeElement);
  switch (key) {
    case "ArrowDown":
      return items[(current + 1) % items.length];
    case "ArrowUp":
      return items[current <= 0 ? items.length - 1 : current - 1];
    case "Home":
      return items[0];
    case "End":
      return items.at(-1);
    default: {
      if (key.length !== 1 || key === " ") return undefined;
      const following = [
        ...items.slice(current + 1),
        ...items.slice(0, current + 1),
      ];
      return following.find((item) =>
        item.textContent.trim().toLowerCase().startsWith(key.toLowerCase()),
      );
    }
  }
}

interface MenuItem {
  label: string;
  icon: IconType;
  isDisabled?: boolean;
  isDanger?: boolean;
}

interface MenuProps<Item extends MenuItem> {
  items: Item[];
  onSelect: (item: Item) => void;
  trigger: (isOpen: boolean) => ReactNode;
  triggerLabel?: string;
  triggerClassName: string;
  align?: keyof typeof ALIGNMENTS;
}

/**
 * A button that opens a menu. `trigger(isOpen)` renders the button's content.
 */
function Menu<Item extends MenuItem>({
  items,
  onSelect,
  trigger,
  triggerLabel,
  triggerClassName,
  align = "start",
}: MenuProps<Item>) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isOpenedByKeyboard = useRef(false);

  const getItems = () => [
    ...(menuRef.current?.querySelectorAll<HTMLElement>(
      '[role="menuitem"]:enabled',
    ) ?? []),
  ];

  useEffect(() => {
    if (!isOpen) return undefined;
    (isOpenedByKeyboard.current ? getItems()[0] : menuRef.current)?.focus();

    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen]);

  const closeAndFocusTrigger = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleMenuKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Escape") {
      closeAndFocusTrigger();
      return;
    }
    const nextItem = findNextItem(getItems(), event.key);
    if (nextItem) {
      event.preventDefault();
      nextItem.focus();
    }
  };

  const handleTriggerKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown" || isOpen) return;
    event.preventDefault();
    isOpenedByKeyboard.current = true;
    setIsOpen(true);
  };

  const handleBlur = ({ relatedTarget }: FocusEvent) => {
    if (relatedTarget && !rootRef.current?.contains(relatedTarget)) {
      setIsOpen(false);
    }
  };

  return (
    <div ref={rootRef} onBlur={handleBlur} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onKeyDown={handleTriggerKeyDown}
        onClick={(event) => {
          // Clicks made with the keyboard have no click count.
          isOpenedByKeyboard.current = event.detail === 0;
          setIsOpen((open) => !open);
        }}
        className={triggerClassName}
      >
        {trigger(isOpen)}
      </button>
      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={triggerLabel}
          tabIndex={-1}
          onKeyDown={handleMenuKeyDown}
          className={`absolute top-full z-50 mt-1 max-h-[calc(100vh-6rem)] min-w-[180px] overflow-auto rounded-md border border-blue-gray-50 bg-white p-3 text-sm text-blue-gray-700 shadow-lg shadow-blue-gray-500/10 outline-hidden ${ALIGNMENTS[align]}`}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              tabIndex={-1}
              disabled={item.isDisabled}
              onClick={() => {
                closeAndFocusTrigger();
                onSelect(item);
              }}
              className={`${ITEM} ${ITEM_TONES[item.isDanger ? "danger" : "neutral"]}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
