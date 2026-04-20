import { KdsStatus } from "@/components/kds/types";

type StatusBadgeProps = {
  status: KdsStatus;
};

const statusClasses: Record<KdsStatus, string> = {
  new: "bg-[var(--status-new)]/20 text-blue-300 border border-blue-400/40",
  prep: "bg-[var(--status-prep)]/20 text-amber-300 border border-amber-400/40",
  ready: "bg-[var(--status-ready)]/20 text-green-300 border border-green-400/40",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`rounded-full px-2 py-1 text-xs font-semibold uppercase tracking-wide ${statusClasses[status]}`}>
      {status}
    </span>
  );
}
