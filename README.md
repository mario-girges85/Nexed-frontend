# Nexed Edu frontend

The Nexed Edu frontend is a React application built with Vite, and Tailwind CSS 4.

## Getting started

```sh
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to the backend origin.

## Project structure

```text
src/
  app/            Composition root: providers, routes, navbar wiring, bootstrap
  features/       One folder per product area
    <feature>/
      api/        Requests, and adapters between backend and app field names
      hooks/      Queries and mutations used by components
      components/ Feature-specific UI
      pages/      Route components
  shared/         Reusable code that knows nothing about any feature
    api/          HTTP client and ApiError
    ui/           Components such as Page, DataTable, FormField, ConfirmDialog
    hooks/ lib/   Generic hooks and functions
  test/           Test setup, fake API and whole-app tests
```

Dependencies point one way: `app` → `features` → `shared`. ESLint enforces this.

## Conventions

- **Requests** go through `httpClient`, which adds the access token, refreshes it on a 401 and throws `ApiError`. Components use hooks, never `api/` or `fetch` for page data.
- **Backend field names** such as `describtion` or `phonenumber` appear only in the adapters in each feature's `api/` folder.
- **Roles** are defined in `src/features/auth/permissions.ts`. Protect a route with `<RequireAccess action="…">` and a control with `useCan("…")`. This only affects the UI; the backend must enforce the same rules.
- **Unsaved forms**: render `<UnsavedChangesGuard isDirty={…} />` in a form, and unmount it before navigating after a save.
- **Lists** that are fully loaded use `useSearchableList`, which keeps the search text and page number in the address.
- **Pages that create, edit and delete** use `useEditorMode`, which asks before replacing a form with unsaved changes.
- **UI components** such as `Button` accept a `className` for layout only. Add a size or variant to change how they look.
- **TypeScript** is used everywhere, in strict mode. Components declare their props as an interface.
- **One source for each fact**: page addresses are in `src/shared/paths.ts`, the app's name in `src/shared/brand.ts`, roles and permissions in `src/features/auth/permissions.ts`, and the backend's field names only in the `*Adapter.ts` and `*Api.ts` files. Forms that create or edit a record use `useRecordForm` with `RecordForm`.
- **Text** goes through `t("English text")` from `src/shared/i18n/i18n.ts`. Add its Arabic to `src/shared/i18n/ar.ts`; a test fails if one is missing. Use `ms-`/`me-`/`start-`/`end-` classes instead of left and right, so that the layout mirrors.

The dashboard shows sample data from `src/features/dashboard/data/sampleData.ts`.

## Available scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.
- `npm run typecheck` checks the TypeScript files.
- `npm test` runs the tests.
- `npm run format` formats the code with Prettier.

## Deployment

Pushing or merging does not deploy: `vercel.json` turns off Vercel's automatic deployments, previews included. To deploy the code you have checked out:

- `npx vercel link` connects the folder to the Vercel project, once per computer.
- `npx vercel` creates a preview deployment.
- `npx vercel --prod` updates the live site. Run it on an up-to-date `main` with no local changes.
