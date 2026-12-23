import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { applyLanguage } from "./shared/i18n/i18n.ts";
import App from "./app/App.tsx";
import AppProviders from "./app/providers/AppProviders.tsx";
import "./shared/styles/global.css";

applyLanguage();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
);
