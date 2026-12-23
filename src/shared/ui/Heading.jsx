const SIZES = {
  xl: "text-3xl leading-snug",
  lg: "text-2xl leading-snug",
  md: "text-xl leading-snug",
  sm: "text-base leading-relaxed",
};

/** `as` sets the level for the page outline; `size` sets how it looks. */
function Heading({ as: Tag, size, className = "", children }) {
  return (
    <Tag
      className={`font-semibold text-blue-gray-900 antialiased wrap-anywhere ${SIZES[size]} ${className}`}
    >
      {children}
    </Tag>
  );
}

export default Heading;
