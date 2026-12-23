import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useFlashNotice } from "../../../shared/hooks/useFlashNotice.js";
import Alert from "../../../shared/ui/Alert.jsx";
import { Button, Card, Typography } from "../../../shared/ui/material.js";
import Page from "../../../shared/ui/Page.jsx";
import QueryBoundary from "../../../shared/ui/QueryBoundary.jsx";
import { useCan } from "../../auth/hooks/useCurrentUser.js";
import CourseCard from "../components/CourseCard.jsx";
import CourseForm, { EditCourseForm } from "../components/CourseForm.jsx";
import DeleteCourseDialog from "../components/DeleteCourseDialog.jsx";
import { useCourses } from "../hooks/useCourses.js";

const IDLE = { type: "idle" };

function CoursesPage() {
  const coursesQuery = useCourses();
  const canManage = useCan("courses.manage");
  const [notice, setNotice] = useFlashNotice();
  const [mode, setMode] = useState(IDLE);

  const enterMode = (nextMode) => {
    setNotice("");
    setMode(nextMode);
  };
  const cancel = () => setMode(IDLE);
  const finish = (message) => {
    setMode(IDLE);
    setNotice(message);
  };
  const startEditing = (course) => {
    enterMode({ type: "edit", course });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Page title="Courses">
      <Page.Header
        eyebrow="Initialization"
        title="Courses"
        description={
          canManage
            ? "Browse and manage courses across academic majors."
            : "Browse courses across academic majors."
        }
        actions={
          canManage && (
            <Button
              onClick={() => enterMode({ type: "create" })}
              className="flex items-center justify-center gap-2"
            >
              <PlusIcon className="h-4 w-4" /> Add course
            </Button>
          )
        }
      />

      {notice && (
        <Alert tone="success" className="mb-4">
          {notice}
        </Alert>
      )}

      {mode.type === "create" && (
        <CourseForm course={null} onSaved={finish} onCancel={cancel} />
      )}
      {mode.type === "edit" && (
        <EditCourseForm
          key={mode.course.id}
          courseId={mode.course.id}
          onSaved={finish}
          onCancel={cancel}
        />
      )}
      {mode.type === "delete" && (
        <DeleteCourseDialog
          course={mode.course}
          onDeleted={finish}
          onCancel={cancel}
        />
      )}

      <QueryBoundary query={coursesQuery} loadingLabel="Loading courses…">
        {(courses) =>
          courses.length === 0 ? (
            <Card className="p-8 text-center">
              <Typography color="blue-gray">
                No courses have been added yet.
              </Typography>
            </Card>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onEdit={canManage ? startEditing : undefined}
                  onDelete={
                    canManage
                      ? () => enterMode({ type: "delete", course })
                      : undefined
                  }
                />
              ))}
            </div>
          )
        }
      </QueryBoundary>
    </Page>
  );
}

export default CoursesPage;
