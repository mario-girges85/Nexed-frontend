import type { ReactNode } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

interface BackLinkProps {
  to: string;
  children: ReactNode;
}

function BackLink({ to, children }: BackLinkProps) {
  return (
    <Link
      to={to}
      className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-blue-800 hover:text-blue-900"
    >
      <ArrowLeftIcon className="h-4 w-4 rtl:rotate-180" /> {children}
    </Link>
  );
}

export default BackLink;
