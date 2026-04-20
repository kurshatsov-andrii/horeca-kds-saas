"use client";

import { useSyncExternalStore } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { TimerBadge } from "@/components/kds/TimerBadge";
import { StatusBadge } from "@/components/kds/StatusBadge";
import { KdsOrder } from "@/components/kds/types";

type OrderCardProps = {
  order: KdsOrder;
  nowTs: number;
  labels?: {
    table: string;
    status: string;
  };
};

export function OrderCard({ order, nowTs, labels }: OrderCardProps) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: order.id,
    data: { status: order.status, order }
  });
  const style = mounted && transform ? { transform: CSS.Translate.toString(transform) } : undefined;

  const ageMinutes = Math.max(0, Math.floor((nowTs - new Date(order.created_at).getTime()) / 60000));
  const urgent = ageMinutes >= 15;

  const dndProps = mounted
    ? {
        ref: setNodeRef,
        ...listeners,
        ...attributes
      }
    : {};

  return (
    <article
      {...dndProps}
      style={style}
      className={[
        "w-full min-h-[120px] rounded-xl border bg-[var(--color-panel)] p-4 text-left",
        "cursor-grab active:cursor-grabbing transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xl",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
        isDragging ? "opacity-40" : "opacity-100",
        urgent
          ? "border-red-400 shadow-[0_0_0_1px_rgba(239,68,68,0.3)] animate-pulse"
          : "border-[var(--color-border)] shadow-lg"
      ].join(" ")}
      aria-label={`Draggable order ${order.id} table ${order.table_number}`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-2xl font-bold leading-none text-white">{labels?.table ?? "Table"} {order.table_number}</p>
          <p className="mt-1 text-xs text-slate-400">#{order.id.slice(0, 8)}</p>
        </div>
        <div className="flex items-center gap-2">
          <TimerBadge createdAt={order.created_at} />
          <StatusBadge status={order.status} />
        </div>
      </div>

      <p className="mb-2 text-xs text-slate-400">{labels?.status ?? "Status"}: {order.status}</p>

      {order.items && order.items.length > 0 && (
        <ul className="space-y-1">
          {order.items.slice(0, 4).map((item, idx) => (
            <li key={`${order.id}-${idx}`} className="text-sm text-slate-200">
              {item.quantity}x {item.name}
              {item.modifiers && item.modifiers.length > 0 && (
                <span className="ml-2 rounded bg-purple-500/20 px-1.5 py-0.5 text-xs text-purple-200">
                  {item.modifiers.join(", ")}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
