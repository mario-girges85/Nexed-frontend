const COLORS = {
  blue: "bg-blue-500/20 text-blue-900",
  purple: "bg-purple-500/20 text-purple-900",
  neutral: "bg-blue-gray-500/20 text-blue-gray-900",
};

/** A small coloured label for a category such as a role. */
function Tag({ color, children }) {
  return (
    <span
      className={`block w-max select-none whitespace-nowrap rounded-md px-2 py-1 text-xs font-bold capitalize leading-none ${COLORS[color]}`}
    >
      {children}
    </span>
  );
}

export default Tag;
