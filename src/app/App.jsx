import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { restoreSession } from "../features/auth/api/authApi.js";
import LoginPage from "../features/auth/pages/LoginPage.jsx";
import HomePage from "../features/home/pages/HomePage.jsx";
import BulkUsersPage from "../features/users/pages/BulkUsersPage.jsx";
import CreateUserPage from "../features/users/pages/CreateUserPage.jsx";
import UsersPage from "../features/users/pages/UsersPage.jsx";
import NexedNavbar from "../shared/components/navigation/NexedNavbar.jsx";

function App() {
  useEffect(() => {
    restoreSession();
  }, []);

  return (
    <BrowserRouter>
      <NexedNavbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/create" element={<CreateUserPage />} />
        <Route path="/users/bulk-upload" element={<BulkUsersPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
