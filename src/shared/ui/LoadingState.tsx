import { t } from "../i18n/i18n.ts";
interface LoadingStateProps {
  label?: string;
}

function LoadingState({ label = t("Loading…") }: LoadingStateProps) {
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
