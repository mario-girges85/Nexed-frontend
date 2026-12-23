import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow.tsx";

interface MessagePanelProps {
  eyebrow: string;
  title: string;
  message: string;
  action: ReactNode;
}

/** A page's whole content when there is only something to say and one step. */
function MessagePanel({ eyebrow, title, message, action }: MessagePanelProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
      <Eyebrow spacing="wide">{eyebrow}</Eyebrow>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900">{title}</h1>
      <p className="mb-6 mt-3 text-slate-600">{message}</p>
      {action}
    </section>
  );
}

export default MessagePanel;
