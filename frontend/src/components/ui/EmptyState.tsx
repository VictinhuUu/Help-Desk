import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

export default function EmptyState({ title, description, action }: {
  title: string; description?: string; action?: ReactNode;
}) {
  return (
    <div className="card p-12 text-center">
      <Inbox className="mx-auto mb-3 text-slate-400" size={40} />
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
