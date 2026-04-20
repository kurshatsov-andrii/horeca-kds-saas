"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { closestCenter, DndContext, type DragEndEvent, DragOverlay } from "@dnd-kit/core";
import { Column } from "@/components/kds/Column";
import { KdsOrder, KdsStatus } from "@/components/kds/types";
import { TranslationKey } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

type KDSBoardProps = {
  initialOrders: KdsOrder[];
  t?: (key: TranslationKey) => string;
};

function sortOldestFirst(a: KdsOrder, b: KdsOrder) {
  return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
}

function playNewOrderSound() {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 880;
  gain.gain.value = 0.05;
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + 0.12);
}

async function updateOrderStatus(id: string, status: KdsStatus) {
  if (!supabase) throw new Error("Missing Supabase client");
  const { error } = await supabase.from("orders").update({ status }).eq("id", id);
  if (error) throw error;
}

function DragGhost({
  order,
  nowTs,
  t
}: {
  order: KdsOrder;
  nowTs: number;
  t: (key: TranslationKey) => string;
}) {
  const ageMinutes = Math.max(0, Math.floor((nowTs - new Date(order.created_at).getTime()) / 60000));
  const urgent = ageMinutes >= 15;

  return (
    <div
      className={[
        "w-[320px] min-h-[120px] rounded-xl border bg-[var(--color-panel)] p-4 text-left shadow-2xl",
        urgent ? "border-red-400" : "border-[var(--color-border)]"
      ].join(" ")}
    >
      <p className="text-2xl font-bold text-white">{t("table")} {order.table_number}</p>
      <p className="mt-1 text-xs text-slate-400">#{order.id.slice(0, 8)}</p>
    </div>
  );
}

export function KDSBoard({ initialOrders, t }: KDSBoardProps) {
  const translate = (key: TranslationKey) => {
    if (typeof t === "function") {
      return t(key);
    }
    const fallback: Record<TranslationKey, string> = {
      dashboard: "Панель кухні",
      supabaseStatus: "Статус Supabase",
      connectionReady: "Підключення встановлено",
      ordersError: "Помилка замовлень",
      new: "Нові",
      prep: "Готуються",
      ready: "Готові",
      table: "Стіл",
      status: "Статус",
      noOrders: "Немає замовлень",
      unknownStatus: "Невідомий статус",
      notLoaded: "Не завантажено"
    };
    return fallback[key] ?? key;
  };

  const [orders, setOrders] = useState<KdsOrder[]>(() => initialOrders);
  const [nowTs, setNowTs] = useState(() => Date.now());
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  const prevNewIdsRef = useRef<Set<string>>(
    new Set(initialOrders.filter((order) => order.status === "new").map((order) => order.id))
  );

  useEffect(() => {
    const intervalId = setInterval(() => setNowTs(Date.now()), 1000 * 30);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const currentNewIds = new Set(
      orders.filter((order) => order.status === "new").map((order) => order.id)
    );
    let hasNewOrder = false;
    currentNewIds.forEach((id) => {
      if (!prevNewIdsRef.current.has(id)) hasNewOrder = true;
    });
    if (hasNewOrder) {
      playNewOrderSound();
      console.log("[kds] new order sound played");
    }
    prevNewIdsRef.current = currentNewIds;
  }, [orders]);

  const grouped = useMemo(() => {
    const base: Record<KdsStatus, KdsOrder[]> = { new: [], prep: [], ready: [] };
    for (const order of orders) base[order.status].push(order);
    base.new.sort(sortOldestFirst);
    base.prep.sort(sortOldestFirst);
    base.ready.sort(sortOldestFirst);
    return base;
  }, [orders]);

  const activeOrder = useMemo(
    () => orders.find((order) => order.id === activeOrderId) ?? null,
    [activeOrderId, orders]
  );

  const updateLocalState = (id: string, status: KdsStatus) => {
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveOrderId(null);

    if (!over) return;

    const orderId = String(active.id);
    const newStatus = String(over.id) as KdsStatus;
    if (newStatus !== "new" && newStatus !== "prep" && newStatus !== "ready") return;

    const order = orders.find((o) => o.id === orderId);
    if (!order || order.status === newStatus) return;

    const previousStatus = order.status;
    updateLocalState(orderId, newStatus);

    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      console.error("[kds] update status error", error);
      updateLocalState(orderId, previousStatus);
    }
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={(event) => setActiveOrderId(String(event.active.id))}
      onDragCancel={() => setActiveOrderId(null)}
      onDragEnd={handleDragEnd}
    >
      <div className="grid h-[calc(100vh-170px)] grid-cols-1 gap-6 md:grid-cols-3 transition-opacity duration-200">
        <Column
          title={translate("new")}
          status="new"
          colorClass="text-blue-400"
          orders={grouped.new}
          nowTs={nowTs}
          noOrdersLabel={translate("noOrders")}
          tableLabel={translate("table")}
          statusLabel={translate("status")}
        />
        <Column
          title={translate("prep")}
          status="prep"
          colorClass="text-amber-400"
          orders={grouped.prep}
          nowTs={nowTs}
          noOrdersLabel={translate("noOrders")}
          tableLabel={translate("table")}
          statusLabel={translate("status")}
        />
        <Column
          title={translate("ready")}
          status="ready"
          colorClass="text-green-400"
          orders={grouped.ready}
          nowTs={nowTs}
          noOrdersLabel={translate("noOrders")}
          tableLabel={translate("table")}
          statusLabel={translate("status")}
        />
      </div>

      <DragOverlay>
        {activeOrder ? <DragGhost order={activeOrder} nowTs={nowTs} t={translate} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
