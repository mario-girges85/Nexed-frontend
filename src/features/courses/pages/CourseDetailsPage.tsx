import SuccessNotice from "../../../shared/ui/SuccessNotice.tsx";
import { PATHS } from "../../../shared/paths.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import { useState } from "react";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEditorMode } from "../../../shared/hooks/useEditorMode.ts";
import BackLink from "../../../shared/ui/BackLink.tsx";
import Button from "../../../shared/ui/Button.tsx";
import DiscardChangesDialog from "../../../shared/ui/DiscardChangesDialog.tsx";
import Page from "../../../shared/ui/Page.tsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.tsx";
import { useCan } from "../../auth/hooks/useCurrentUser.ts";
import type { Course } from "../api/courseAdapter.ts";
import CourseDetails from "../components/CourseDetails.tsx";
import CourseForm from "../components/CourseForm.tsx";
import DeleteCourseDialog from "../components/DeleteCourseDialog.tsx";
import { useCourse } from "../hooks/useCourses.ts";

const TITLE = t("Course details");

function CourseDetailsPage() {
  const { courseId = "" } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const courseQuery = useCourse(courseId);
  const canManage = useCan("courses.manage");
  const [notice, setNotice] = useState("");
  const { mode, enterMode, exitMode, onDirtyChange, discardPrompt } =
    useEditorMode<Course>({ onEnter: () => setNotice("") });

  return (
    <Page title={courseQuery.data?.name ?? TITLE}>
      <Page.Header
        eyebrow={t("Initialization")}
        title={TITLE}
        description={t("Course information, credit hours, and prerequisites.")}
      />
      <BackLink to={`${PATHS.courses}${state?.listSearch ?? ""}`}>
        {t("All courses")}
      </BackLink>

      <SuccessNotice message={notice} />

      <QueryBoundary query={courseQuery} loadingLabel={t("Loading course…")}>
        {(course) => (
          <>
            {canManage && mode.type === "edit" && (
              <CourseForm
                course={course}
                onDirtyChange={onDirtyChange}
                onCancel={exitMode}
                onSaved={(message) => {
                  exitMode();
                  setNotice(message);
                }}
              />
            )}
            {discardPrompt && <DiscardChangesDialog {...discardPrompt} />}
            {canManage && mode.type === "delete" && (
              <DeleteCourseDialog
                item={course}
                onCancel={exitMode}
                onDeleted={(message) =>
                  navigate(PATHS.courses, {
                    replace: true,
                    state: { notice: message },
                  })
                }
              />
            )}
            <CourseDetails
              course={course}
              actions={
                canManage && (
                  <>
                    <Button
                      onClick={() => enterMode({ type: "edit", item: course })}
                      className="flex items-center gap-2"
                    >
                      <PencilSquareIcon className="h-4 w-4" />{" "}
                      {t("Edit course")}
                    </Button>
                    <Button
                      variant="outlined"
                      color="red"
                      onClick={() =>
                        enterMode({ type: "delete", item: course })
                      }
                      className="flex items-center gap-2"
                    >
                      <TrashIcon className="h-4 w-4" /> {t("Delete course")}
                    </Button>
                  </>
                )
              }
            />
          </>
        )}
      </QueryBoundary>
    </Page>
  );
}

export default CourseDetailsPage;
