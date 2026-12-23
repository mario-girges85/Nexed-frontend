import DeleteMajorDialog from "../components/DeleteMajorDialog.tsx";
import AddButton from "../../../shared/ui/AddButton.tsx";
import SuccessNotice from "../../../shared/ui/SuccessNotice.tsx";
import { t } from "../../../shared/i18n/i18n.ts";
import { useEditorMode } from "../../../shared/hooks/useEditorMode.ts";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.ts";
import DiscardChangesDialog from "../../../shared/ui/DiscardChangesDialog.tsx";
import Page from "../../../shared/ui/Page.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import MajorForm from "../components/MajorForm.tsx";
import MajorsTable from "../components/MajorsTable.tsx";
import type { Major } from "../api/majorAdapter.ts";
import { useMajors } from "../hooks/useMajors.ts";

const TITLE = t("Majors");

function MajorsPage() {
  const majorsQuery = useMajors();
  const [notice, setNotice] = useFlashNotice();
  const { mode, enterMode, exitMode, onDirtyChange, discardPrompt } =
    useEditorMode<Major>({
      onEnter: () => setNotice(""),
    });

  const finish = (message: string) => {
    exitMode();
    setNotice(message);
  };

  return (
    <Page title={TITLE}>
      <Page.Header
        eyebrow={t("Initialization")}
        title={TITLE}
        description={t("Manage academic majors and their program types.")}
        actions={
          <AddButton onClick={() => enterMode({ type: "create" })}>
            {t("Add major")}
          </AddButton>
        }
      />

      <SuccessNotice message={notice} />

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
        <DeleteMajorDialog
          item={mode.item}
          onDeleted={finish}
          onCancel={exitMode}
        />
      )}
    </Page>
  );
}

export default MajorsPage;
