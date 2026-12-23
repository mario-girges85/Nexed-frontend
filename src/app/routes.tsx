import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import RequireAccess from "../features/auth/components/RequireAccess.tsx";
import LogoutPage from "../features/auth/pages/LogoutPage.tsx";
import HomePage from "../features/home/pages/HomePage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";

const LoginPage = lazy(() => import("../features/auth/pages/LoginPage.tsx"));
const DashboardPage = lazy(
  () => import("../features/dashboard/pages/DashboardPage.tsx"),
);
const UsersPage = lazy(() => import("../features/users/pages/UsersPage.tsx"));
const CreateUserPage = lazy(
  () => import("../features/users/pages/CreateUserPage.tsx"),
);
const BulkUsersPage = lazy(
  () => import("../features/users/pages/BulkUsersPage.tsx"),
);
const MajorsPage = lazy(
  () => import("../features/majors/pages/MajorsPage.tsx"),
);
const CoursesPage = lazy(
  () => import("../features/courses/pages/CoursesPage.tsx"),
);
const CourseDetailsPage = lazy(
  () => import("../features/courses/pages/CourseDetailsPage.tsx"),
);

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/logout" element={<LogoutPage />} />
      <Route element={<RequireAccess />}>
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
      <Route element={<RequireAccess action="users.manage" />}>
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/create" element={<CreateUserPage />} />
        <Route path="/users/bulk-upload" element={<BulkUsersPage />} />
      </Route>
      <Route element={<RequireAccess action="majors.manage" />}>
        <Route path="/majors" element={<MajorsPage />} />
      </Route>
      <Route element={<RequireAccess action="courses.view" />}>
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
