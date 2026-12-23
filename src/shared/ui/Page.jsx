import { useEffect } from "react";
import { Typography } from "./material.js";

const WIDTHS = {
  narrow: "max-w-3xl",
  medium: "max-w-5xl",
  wide: "max-w-6xl",
};

function Page({ title, width = "wide", children }) {
  useEffect(() => {
    document.title = title ? `${title} | Nexed Edu` : "Nexed Edu";
  }, [title]);

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className={`mx-auto ${WIDTHS[width]}`}>{children}</div>
    </main>
  );
}

function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
        <Typography as="h1" variant="h3" color="blue-gray" className="mt-2">
          {title}
        </Typography>
        <Typography color="gray" className="mt-2 max-w-2xl font-normal">
          {description}
        </Typography>
      </div>
      {actions}
    </header>
  );
}

Page.Header = PageHeader;

export default Page;
