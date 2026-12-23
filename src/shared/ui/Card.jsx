const ELEVATIONS = {
  raised: "shadow-md",
  interactive:
    "border border-slate-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg",
};

function Card({ elevation = "raised", className = "", children }) {
  return (
    <div
      className={`relative flex flex-col rounded-xl bg-white text-gray-700 ${ELEVATIONS[elevation]} ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
