import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const materialTailwind = {
  group: ["@material-tailwind/react", "@material-tailwind/react/**"],
  message: "Import it from shared/ui/material.js instead.",
};
const notFrom = (layer, message) => ({ group: [`**/${layer}/**`], message });

// Dependencies point one way: app -> features -> shared.
const restrictImports = (...patterns) => ({
  "no-restricted-imports": [
    "error",
    { patterns: [materialTailwind, ...patterns] },
  ],
});

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{js,jsx,ts}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  { files: ["**/*.ts"], extends: [tseslint.configs.recommended] },
  { files: ["src/**"], rules: restrictImports() },
  {
    files: ["src/features/**"],
    rules: restrictImports(notFrom("app", "Features must not depend on app.")),
  },
  {
    files: ["src/shared/**"],
    rules: restrictImports(
      notFrom("app", "Shared code must not depend on app."),
      notFrom("features", "Shared code must not depend on features."),
    ),
  },
  {
    files: ["src/shared/ui/material.js"],
    rules: { "no-restricted-imports": "off" },
  },
]);
