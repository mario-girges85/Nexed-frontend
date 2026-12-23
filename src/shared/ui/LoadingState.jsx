function LoadingState({ label = "Loading…" }) {
  return (
    <div
      role="status"
      className="rounded-2xl bg-white p-6 text-slate-600 shadow-sm"
    >
      {label}
    </div>
  );
}

export default LoadingState;
