import { usePageMain } from "../hooks/usePageMain.js";
import Heading from "./Heading.jsx";

const WIDTHS = {
  narrow: "max-w-3xl",
  medium: "max-w-5xl",
  wide: "max-w-6xl",
};

function Page({ title, width = "wide", children }) {
  const mainProps = usePageMain(title);

  return (
    <main
      {...mainProps}
      className="outline-hidden min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className={`mx-auto ${WIDTHS[width]}`}>{children}</div>
    </main>
  );
}

function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-800">
          {eyebrow}
        </p>
        <Heading as="h1" size="xl" className="mt-2">
          {title}
        </Heading>
        <p className="mt-2 max-w-2xl leading-relaxed text-gray-700">
          {description}
        </p>
      </div>
      {actions}
    </header>
  );
}

Page.Header = PageHeader;

export default Page;
