import type { ReactNode } from "react";
const ELEVATIONS = {
  raised: "shadow-md",
  interactive:
    "border border-slate-100 shadow-xs transition hover:-translate-y-1 hover:shadow-lg",
};

interface CardProps {
  elevation?: keyof typeof ELEVATIONS;
  className?: string;
  children: ReactNode;
}

function Card({ elevation = "raised", className = "", children }: CardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-xl bg-white text-gray-700 ${ELEVATIONS[elevation]} ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
