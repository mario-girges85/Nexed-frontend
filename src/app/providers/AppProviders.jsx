import { ThemeProvider } from "@material-tailwind/react";

function AppProviders({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}

export default AppProviders;
