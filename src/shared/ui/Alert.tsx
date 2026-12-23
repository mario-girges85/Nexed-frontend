import { t } from "../i18n/i18n.ts";
import type { ReactNode } from "react";
const TONES = {
  success: {
    role: "status",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  warning: {
    role: "status",
    className: "border-amber-200 bg-amber-50 text-amber-900",
  },
  error: { role: "alert", className: "border-red-200 bg-red-50 text-red-800" },
};

interface AlertProps {
  tone: keyof typeof TONES;
  onRetry?: () => void;
  className?: string;
  children: ReactNode;
}

function Alert({ tone, onRetry, className = "", children }: AlertProps) {
  const { role, className: toneClassName } = TONES[tone];
  return (
    <div
      role={role}
      className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm ${toneClassName} ${className}`}
    >
      <span className="wrap-anywhere">{children}</span>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="shrink-0 font-semibold underline"
        >
          {t("Try again")}
        </button>
      )}
    </div>
  );
}

export default Alert;
