import { t } from "../../../shared/i18n/i18n.ts";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useEditorMode } from "../../../shared/hooks/useEditorMode.ts";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import ConfirmDialog from "../../../shared/ui/ConfirmDialog.tsx";
import Button from "../../../shared/ui/Button.tsx";
import DiscardChangesDialog from "../../../shared/ui/DiscardChangesDialog.tsx";
import Page from "../../../shared/ui/Page.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import MajorForm from "../components/MajorForm.tsx";
import MajorsTable from "../components/MajorsTable.tsx";
import type { Major } from "../api/majorAdapter.ts";
import { useDeleteMajor, useMajors } from "../hooks/useMajors.ts";

function MajorsPage() {
  const majorsQuery = useMajors();
  const deleteMajor = useDeleteMajor();
  const [notice, setNotice] = useFlashNotice();
  const { mode, enterMode, exitMode, onDirtyChange, discardPrompt } =
    useEditorMode<Major>({
      onEnter() {
        setNotice("");
        deleteMajor.reset();
      },
    });

  const finish = (message: string) => {
    exitMode();
    setNotice(message);
  };

  return (
    <Page title={t("Majors")}>
      <Page.Header
        eyebrow={t("Initialization")}
        title={t("Majors")}
        description={t("Manage academic majors and their program types.")}
        actions={
          <Button
            onClick={() => enterMode({ type: "create" })}
            className="flex items-center justify-center gap-2"
          >
            <PlusIcon className="h-4 w-4" /> {t("Add major")}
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

      <QueryBoundary query={majorsQuery} loadingLabel={t("Loading majors…")}>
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
          title={t("Delete {name}?", { name: mode.item.name })}
          message={t("This action cannot be undone.")}
          confirmLabel={t("Delete")}
          pendingLabel={t("Deleting…")}
          isPending={deleteMajor.isPending}
          error={deleteMajor.error}
          onCancel={exitMode}
          onConfirm={() =>
            deleteMajor.mutate(mode.item.id, {
              onSuccess: () =>
                finish(
                  t("{name} deleted successfully.", { name: mode.item.name }),
                ),
            })
          }
        />
      )}
    </Page>
  );
}

export default MajorsPage;
