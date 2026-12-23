import { Link, type LinkProps } from "react-router-dom";

const VARIANTS = {
  filled: "bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg",
  primary:
    "bg-blue-800 text-white shadow-md shadow-blue-800/20 hover:shadow-lg",
  outlined: "border border-gray-900 text-gray-900 hover:opacity-75",
};

interface LinkButtonProps extends LinkProps {
  variant?: keyof typeof VARIANTS;
}

/** A link that looks like a button; a <button> inside an <a> is invalid HTML. */
function LinkButton({
  variant = "filled",
  className = "",
  ...linkProps
}: LinkButtonProps) {
  return (
    <Link
      {...linkProps}
      className={`inline-block rounded-lg px-4 py-2 text-center text-xs font-bold uppercase transition-all focus-visible:ring-2 focus-visible:ring-blue-500 ${VARIANTS[variant]} ${className}`}
    />
  );
}

export default LinkButton;
