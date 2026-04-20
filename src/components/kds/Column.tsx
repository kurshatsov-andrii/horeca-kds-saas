import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { OrderCard } from "@/components/kds/OrderCard";
import { KdsOrder, KdsStatus } from "@/components/kds/types";

type ColumnProps = {
  title: string;
  status: KdsStatus;
  colorClass: string;
  orders: KdsOrder[];
  nowTs: number;
  noOrdersLabel: string;
  tableLabel?: string;
  statusLabel?: string;
};

export function Column({
  title,
  status,
  colorClass,
  orders,
  nowTs,
  noOrdersLabel,
  tableLabel = "Table",
  statusLabel = "Status"
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <section
      ref={setNodeRef}
      className={[
        "flex h-full min-h-0 flex-col rounded-xl border bg-[#111827] transition-colors duration-200",
        isOver ? "border-blue-400/70 shadow-[0_0_0_1px_rgba(59,130,246,0.5)]" : "border-[var(--color-border)]"
      ].join(" ")}
    >
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--color-border)] bg-[#111827] px-4 py-3">
        <h2 className={`text-lg font-semibold ${colorClass}`}>{title}</h2>
        <span className="rounded-full bg-white/10 px-2 py-1 text-xs font-semibold text-slate-200">
          {orders.length}
        </span>
      </header>

      <SortableContext items={orders.map((order) => order.id)} strategy={verticalListSortingStrategy}>
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
          {orders.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[var(--color-border)] p-4 text-sm text-slate-400">
              {noOrdersLabel}
            </div>
          ) : (
            orders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                nowTs={nowTs}
                labels={{ table: tableLabel, status: statusLabel }}
              />
            ))
          )}
        </div>
      </SortableContext>
    </section>
  );
}
