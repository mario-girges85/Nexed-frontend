import { PlusIcon } from "@heroicons/react/24/outline";
import { useEditorMode } from "../../../shared/hooks/useEditorMode.js";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.js";
import Alert from "../../../shared/ui/Alert.jsx";
import ConfirmDialog from "../../../shared/ui/ConfirmDialog.jsx";
import Button from "../../../shared/ui/Button.jsx";
import DiscardChangesDialog from "../../../shared/ui/DiscardChangesDialog.jsx";
import Page from "../../../shared/ui/Page.jsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.jsx";
import MajorForm from "../components/MajorForm.jsx";
import MajorsTable from "../components/MajorsTable.jsx";
import { useDeleteMajor, useMajors } from "../hooks/useMajors.js";

function MajorsPage() {
  const majorsQuery = useMajors();
  const deleteMajor = useDeleteMajor();
  const [notice, setNotice] = useFlashNotice();
  const { mode, enterMode, exitMode, onDirtyChange, discardPrompt } =
    useEditorMode({
      onEnter() {
        setNotice("");
        deleteMajor.reset();
      },
    });

  const finish = (message) => {
    exitMode();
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
          key={mode.item?.id ?? "new"}
          major={mode.item ?? null}
          onDirtyChange={onDirtyChange}
          onSaved={finish}
          onCancel={exitMode}
        />
      )}

      <QueryBoundary query={majorsQuery} loadingLabel="Loading majors…">
        {(majors) => (
          <MajorsTable
            majors={majors}
            onEdit={(major) => enterMode({ type: "edit", item: major })}
            onDelete={(major) => enterMode({ type: "delete", item: major })}
          />
        )}
      </QueryBoundary>

      {discardPrompt && <DiscardChangesDialog {...discardPrompt} />}
      {mode.type === "delete" && (
        <ConfirmDialog
          title={`Delete ${mode.item.name}?`}
          message="This action cannot be undone."
          confirmLabel="Delete"
          pendingLabel="Deleting…"
          isPending={deleteMajor.isPending}
          error={deleteMajor.error}
          onCancel={exitMode}
          onConfirm={() =>
            deleteMajor.mutate(mode.item.id, {
              onSuccess: () =>
                finish(`${mode.item.name} deleted successfully.`),
            })
          }
        />
      )}
    </Page>
  );
}

export default MajorsPage;
