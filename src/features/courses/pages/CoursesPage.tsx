import { t } from "../../../shared/i18n/i18n.ts";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useEditorMode } from "../../../shared/hooks/useEditorMode.ts";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import Button from "../../../shared/ui/Button.tsx";
import DiscardChangesDialog from "../../../shared/ui/DiscardChangesDialog.tsx";
import Page from "../../../shared/ui/Page.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import { useCan } from "../../auth/hooks/useCurrentUser.ts";
import type { Course } from "../api/courseAdapter.ts";
import CourseForm, { EditCourseForm } from "../components/CourseForm.tsx";
import CourseList from "../components/CourseList.tsx";
import DeleteCourseDialog from "../components/DeleteCourseDialog.tsx";
import { useCourses } from "../hooks/useCourses.ts";

function CoursesPage() {
  const coursesQuery = useCourses();
  const canManage = useCan("courses.manage");
  const [notice, setNotice] = useFlashNotice();
  const { mode, enterMode, exitMode, onDirtyChange, discardPrompt } =
    useEditorMode<Course>({
      onEnter({ type }) {
        setNotice("");
        if (type === "edit") window.scrollTo({ top: 0, behavior: "smooth" });
      },
    });

  const finish = (message: string) => {
    exitMode();
    setNotice(message);
  };
  const formProps = { onSaved: finish, onCancel: exitMode, onDirtyChange };

  return (
    <Page title={t("Courses")}>
      <Page.Header
        eyebrow={t("Initialization")}
        title={t("Courses")}
        description={
          canManage
            ? t("Browse and manage courses across academic majors.")
            : t("Browse courses across academic majors.")
        }
        actions={
          canManage && (
            <Button
              onClick={() => enterMode({ type: "create" })}
              className="flex items-center justify-center gap-2"
            >
              <PlusIcon className="h-4 w-4" /> {t("Add course")}
            </Button>
          )
        }
      />

      {notice && (
        <Alert tone="success" className="mb-4">
          {notice}
        </Alert>
      )}

      {canManage && mode.type === "create" && (
        <CourseForm course={null} {...formProps} />
      )}
      {canManage && mode.type === "edit" && (
        <EditCourseForm
          key={mode.item.id}
          courseId={mode.item.id}
          {...formProps}
        />
      )}
      {canManage && mode.type === "delete" && (
        <DeleteCourseDialog
          course={mode.item}
          onDeleted={finish}
          onCancel={exitMode}
        />
      )}
      {discardPrompt && <DiscardChangesDialog {...discardPrompt} />}

      <QueryBoundary query={coursesQuery} loadingLabel={t("Loading courses…")}>
        {(courses) => (
          <CourseList
            courses={courses}
            onEdit={
              canManage
                ? (item) => enterMode({ type: "edit", item })
                : undefined
            }
            onDelete={
              canManage
                ? (item) => enterMode({ type: "delete", item })
                : undefined
            }
          />
        )}
      </QueryBoundary>
    </Page>
  );
}

export default CoursesPage;
