import LinkButton from "../../shared/ui/LinkButton.tsx";
import Page from "../../shared/ui/Page.tsx";

function NotFoundPage() {
  return (
    <Page title="Page not found" width="narrow">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-800">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Page not found
        </h1>
        <p className="mb-6 mt-3 text-slate-600">
          The address may be wrong, or the page may have moved.
        </p>
        <LinkButton to="/">Go to home</LinkButton>
      </section>
    </Page>
  );
}

export default NotFoundPage;
