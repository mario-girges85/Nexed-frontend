import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.js";
import Alert from "../../../shared/ui/Alert.jsx";
import ConfirmDialog from "../../../shared/ui/ConfirmDialog.jsx";
import { Button } from "../../../shared/ui/material.js";
import Page from "../../../shared/ui/Page.jsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.jsx";
import MajorForm from "../components/MajorForm.jsx";
import MajorsTable from "../components/MajorsTable.jsx";
import { useDeleteMajor, useMajors } from "../hooks/useMajors.js";

const IDLE = { type: "idle" };

function MajorsPage() {
  const majorsQuery = useMajors();
  const deleteMajor = useDeleteMajor();
  const [notice, setNotice] = useFlashNotice();
  // One value, so the page can never be creating, editing and deleting at once.
  const [mode, setMode] = useState(IDLE);

  const enterMode = (nextMode) => {
    setNotice("");
    deleteMajor.reset();
    setMode(nextMode);
  };
  const finish = (message) => {
    setMode(IDLE);
    setNotice(message);
  };

  return (
    <Page title="Majors">
      <Page.Header
        eyebrow="Initialization"
        title="Majors"
        description="Manage academic majors and their program types."
        actions={
          <Button
            onClick={() => enterMode({ type: "create" })}
            className="flex items-center justify-center gap-2"
          >
            <PlusIcon className="h-4 w-4" /> Add major
          </Button>
        }
      />

      {notice && (
        <Alert tone="success" className="mb-4">
          {notice}
        </Alert>
      )}

      {(mode.type === "create" || mode.type === "edit") && (
        <MajorForm
          key={mode.major?.id ?? "new"}
          major={mode.major ?? null}
          onSaved={finish}
          onCancel={() => setMode(IDLE)}
        />
      )}

      <QueryBoundary query={majorsQuery} loadingLabel="Loading majors…">
        {(majors) => (
          <MajorsTable
            majors={majors}
            onEdit={(major) => enterMode({ type: "edit", major })}
            onDelete={(major) => enterMode({ type: "delete", major })}
          />
        )}
      </QueryBoundary>

      {mode.type === "delete" && (
        <ConfirmDialog
          title={`Delete ${mode.major.name}?`}
          message="This action cannot be undone."
          confirmLabel="Delete"
          pendingLabel="Deleting…"
          isPending={deleteMajor.isPending}
          error={deleteMajor.error}
          onCancel={() => setMode(IDLE)}
          onConfirm={() =>
            deleteMajor.mutate(mode.major.id, {
              onSuccess: () =>
                finish(`${mode.major.name} deleted successfully.`),
            })
          }
        />
      )}
    </Page>
  );
}

export default MajorsPage;
