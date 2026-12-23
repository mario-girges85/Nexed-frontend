import type { ComponentProps } from "react";

const BASE =
  "select-none text-center align-middle transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none";

const LABEL = "rounded-lg text-xs font-bold uppercase";
const SIZES = {
  compact: `${LABEL} px-2 py-2`,
  sm: `${LABEL} px-4 py-2`,
  md: `${LABEL} px-6 py-3`,
  form: "block w-full rounded-xl px-6 py-3 text-sm font-semibold",
};

const FILLED = "text-white shadow-md hover:shadow-lg active:opacity-[0.85]";
const OUTLINED = "border hover:opacity-75 active:opacity-[0.85]";
const VARIANTS = {
  filled: {
    gray: `${FILLED} bg-gray-900 shadow-gray-900/10 hover:shadow-gray-900/20`,
    blue: `${FILLED} bg-blue-800 shadow-blue-800/20 hover:shadow-blue-800/40`,
    red: `${FILLED} bg-red-700 shadow-red-700/20 hover:shadow-red-700/40`,
  },
  outlined: {
    gray: `${OUTLINED} border-gray-900 text-gray-900`,
    red: `${OUTLINED} border-red-700 text-red-700`,
  },
  text: {
    gray: "text-gray-900 hover:bg-gray-900/10 active:bg-gray-900/20",
    red: "text-red-700 hover:bg-red-700/10 active:bg-red-700/30",
  },
};

// Each variant offers its own colours, so an unstyled pair is a type error.
type Look = {
  [Variant in keyof typeof VARIANTS]: {
    variant: Variant;
    color?: keyof (typeof VARIANTS)[Variant];
  };
};
type ButtonProps = ComponentProps<"button"> & {
  size?: keyof typeof SIZES;
} & (
    | Look["outlined"]
    | Look["text"]
    | (Omit<Look["filled"], "variant"> & { variant?: "filled" })
  );

/** `className` is for layout only; add a size or variant to change the look. */
function Button({
  variant = "filled",
  color = "gray",
  size = "md",
  type = "button",
  className = "",
  ...buttonProps
}: ButtonProps) {
  const colors: Record<string, string> = VARIANTS[variant];
  return (
    <button
      {...buttonProps}
      type={type}
      className={`${BASE} ${SIZES[size]} ${colors[color]} ${className}`}
    />
  );
}

export default Button;
