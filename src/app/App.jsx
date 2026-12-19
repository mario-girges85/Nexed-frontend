import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { restoreSession } from "../features/auth/api/authApi.js";
import NexedNavbar from "../shared/components/navigation/NexedNavbar.jsx";
import AppRoutes from "./routes.jsx";

function App() {
  useEffect(() => {
    restoreSession();
  }, []);

  return (
    <BrowserRouter>
      <NexedNavbar />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
