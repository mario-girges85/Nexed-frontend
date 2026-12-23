import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const notFrom = (layer, message) => ({ group: [`**/${layer}/**`], message });

// Dependencies point one way: app -> features -> shared.
const restrictImports = (...patterns) => ({
  "no-restricted-imports": ["error", { patterns }],
});

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{js,ts,tsx}"],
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
  { files: ["**/*.{ts,tsx}"], extends: [tseslint.configs.recommended] },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/test/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            ":matches(JSXAttribute[name.name=/^(to|path)$/], Property[key.name='to'], CallExpression[callee.name='navigate']) > Literal[value=/^\\u002F/]",
          message: "Use PATHS from src/shared/paths.ts.",
        },
      ],
    },
  },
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
]);
