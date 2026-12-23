import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import RequireAccess from "../features/auth/components/RequireAccess.jsx";
import LogoutPage from "../features/auth/pages/LogoutPage.jsx";
import HomePage from "../features/home/pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

const LoginPage = lazy(() => import("../features/auth/pages/LoginPage.jsx"));
const DashboardPage = lazy(
  () => import("../features/dashboard/pages/DashboardPage.jsx"),
);
const UsersPage = lazy(() => import("../features/users/pages/UsersPage.jsx"));
const CreateUserPage = lazy(
  () => import("../features/users/pages/CreateUserPage.jsx"),
);
const BulkUsersPage = lazy(
  () => import("../features/users/pages/BulkUsersPage.jsx"),
);
const MajorsPage = lazy(
  () => import("../features/majors/pages/MajorsPage.jsx"),
);
const CoursesPage = lazy(
  () => import("../features/courses/pages/CoursesPage.jsx"),
);
const CourseDetailsPage = lazy(
  () => import("../features/courses/pages/CourseDetailsPage.jsx"),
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
