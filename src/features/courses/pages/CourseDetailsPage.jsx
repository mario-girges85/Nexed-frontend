import { useState } from "react";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useNavigate, useParams } from "react-router-dom";
import Alert from "../../../shared/ui/Alert.jsx";
import BackLink from "../../../shared/ui/BackLink.jsx";
import { Button } from "../../../shared/ui/material.js";
import Page from "../../../shared/ui/Page.jsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.jsx";
import { useCan } from "../../auth/hooks/useCurrentUser.js";
import CourseDetails from "../components/CourseDetails.jsx";
import CourseForm from "../components/CourseForm.jsx";
import DeleteCourseDialog from "../components/DeleteCourseDialog.jsx";
import { useCourse } from "../hooks/useCourses.js";

function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const courseQuery = useCourse(courseId);
  const canManage = useCan("courses.manage");
  const [mode, setMode] = useState("viewing");
  const [notice, setNotice] = useState("");

  const enterMode = (nextMode) => {
    setNotice("");
    setMode(nextMode);
  };

  return (
    <Page title={courseQuery.data?.name ?? "Course details"}>
      <Page.Header
        eyebrow="Initialization"
        title="Course details"
        description="Course information, credit hours, and prerequisites."
      />
      <BackLink to="/courses">All courses</BackLink>

      {notice && (
        <Alert tone="success" className="mb-4">
          {notice}
        </Alert>
      )}

      <QueryBoundary query={courseQuery} loadingLabel="Loading course…">
        {(course) => (
          <>
            {mode === "editing" && (
              <CourseForm
                course={course}
                onCancel={() => setMode("viewing")}
                onSaved={(message) => {
                  setMode("viewing");
                  setNotice(message);
                }}
              />
            )}
            {mode === "deleting" && (
              <DeleteCourseDialog
                course={course}
                onCancel={() => setMode("viewing")}
                onDeleted={(message) =>
                  navigate("/courses", {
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
                      onClick={() => enterMode("editing")}
                      className="flex items-center gap-2"
                    >
                      <PencilSquareIcon className="h-4 w-4" /> Edit course
                    </Button>
                    <Button
                      variant="outlined"
                      color="red"
                      onClick={() => enterMode("deleting")}
                      className="flex items-center gap-2"
                    >
                      <TrashIcon className="h-4 w-4" /> Delete course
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
