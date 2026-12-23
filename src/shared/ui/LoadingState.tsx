interface LoadingStateProps {
  label?: string;
}

function LoadingState({ label = "Loading…" }: LoadingStateProps) {
  return (
    <div
      role="status"
      className="rounded-2xl bg-white p-6 text-slate-600 shadow-xs"
    >
      {label}
    </div>
  );
}

export default LoadingState;
