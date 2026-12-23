import { useState } from "react";

const IDLE = { type: "idle" };

const isSameMode = (a, b) => a.type === b.type && a.item?.id === b.item?.id;

/**
 * Tracks what a page is doing as one `{ type, item }` value, so it can never be
 * creating, editing and deleting at once. Asks before replacing a form that
 * has unsaved changes: render `discardPrompt` when it is set.
 */
export function useEditorMode({ onEnter } = {}) {
  const [mode, setMode] = useState(IDLE);
  const [requestedMode, setRequestedMode] = useState(null);
  const [isDirty, setIsDirty] = useState(false);

  const change = (nextMode) => {
    setRequestedMode(null);
    setMode(nextMode);
  };
  const enter = (nextMode) => {
    change(nextMode);
    onEnter?.(nextMode);
  };

  return {
    mode,
    enterMode(nextMode) {
      if (isSameMode(nextMode, mode)) return;
      if (isDirty) setRequestedMode(nextMode);
      else enter(nextMode);
    },
    exitMode: () => change(IDLE),
    onDirtyChange: setIsDirty,
    discardPrompt: requestedMode && {
      title: "Discard your changes?",
      confirmLabel: "Discard changes",
      onConfirm: () => enter(requestedMode),
      onCancel: () => setRequestedMode(null),
    },
  };
}
