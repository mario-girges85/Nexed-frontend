import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

function BackLink({ to, children }) {
  return (
    <Link
      to={to}
      className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
    >
      <ArrowLeftIcon className="h-4 w-4" /> {children}
    </Link>
  );
}

export default BackLink;
