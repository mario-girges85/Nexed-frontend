import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage.jsx";
import HomePage from "../features/home/pages/HomePage.jsx";
import BulkUsersPage from "../features/users/pages/BulkUsersPage.jsx";
import CreateUserPage from "../features/users/pages/CreateUserPage.jsx";
import UsersPage from "../features/users/pages/UsersPage.jsx";
import MajorsPage from "../features/majors/pages/MajorsPage.jsx";
import CoursesPage from "../features/courses/pages/CoursesPage.jsx";
import DashboardPage from "../features/dashboard/pages/DashboardPage.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/users/create" element={<CreateUserPage />} />
      <Route path="/users/bulk-upload" element={<BulkUsersPage />} />
      <Route path="/majors" element={<MajorsPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:courseId" element={<CoursesPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
