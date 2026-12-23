import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "../../shared/ui/material.js";
import { queryClient } from "../bootstrap.js";

function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryClientProvider>
  );
}

export default AppProviders;
