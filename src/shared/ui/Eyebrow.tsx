import type { ReactNode } from "react";

const SPACING = {
  normal: "tracking-[0.16em]",
  wide: "tracking-[0.18em]",
  wider: "tracking-[0.2em]",
};

interface EyebrowProps {
  spacing?: keyof typeof SPACING;
  className?: string;
  children: ReactNode;
}

/** The small line above a heading. */
function Eyebrow({
  spacing = "normal",
  className = "",
  children,
}: EyebrowProps) {
  return (
    <p
      className={`text-sm font-semibold uppercase text-blue-800 ${SPACING[spacing]} ${className}`}
    >
      {children}
    </p>
  );
}

export default Eyebrow;
