import { t } from "../i18n/i18n.ts";
import { useState } from "react";

interface Identified {
  id: number;
}

export type EditorMode<Item> =
  | { type: "idle" | "create"; item?: undefined }
  | { type: "edit" | "delete"; item: Item };

const IDLE = { type: "idle" } as const;

const isSameMode = (a: EditorMode<Identified>, b: EditorMode<Identified>) =>
  a.type === b.type && a.item?.id === b.item?.id;

/**
 * Tracks what a page is doing as one `{ type, item }` value, so it can never be
 * creating, editing and deleting at once. Asks before replacing a form that
 * has unsaved changes: render `discardPrompt` when it is set.
 */
export function useEditorMode<Item extends Identified>({
  onEnter,
}: { onEnter?: (mode: EditorMode<Item>) => void } = {}) {
  const [mode, setMode] = useState<EditorMode<Item>>(IDLE);
  const [requestedMode, setRequestedMode] = useState<EditorMode<Item> | null>(
    null,
  );
  const [isDirty, setIsDirty] = useState(false);

  const change = (nextMode: EditorMode<Item>) => {
    setRequestedMode(null);
    setMode(nextMode);
  };
  const enter = (nextMode: EditorMode<Item>) => {
    change(nextMode);
    onEnter?.(nextMode);
  };

  return {
    mode,
    enterMode(nextMode: EditorMode<Item>) {
      if (isSameMode(nextMode, mode)) return;
      if (isDirty) setRequestedMode(nextMode);
      else enter(nextMode);
    },
    exitMode: () => change(IDLE),
    onDirtyChange: setIsDirty,
    discardPrompt: requestedMode && {
      title: t("Discard your changes?"),
      confirmLabel: t("Discard changes"),
      onConfirm: () => enter(requestedMode),
      onCancel: () => setRequestedMode(null),
    },
  };
}
