import { KDSDashboardClient } from "@/components/kds/KDSDashboardClient";
import { KdsOrder } from "@/components/kds/types";
import { fetchHealthCheck, fetchOrdersForDashboard } from "@/lib/supabase";

export default async function DashboardPage() {
  console.log("[dashboard] render:start");
  let health = { ok: false, message: "Unknown status" };
  let ordersResult: { ok: boolean; error: string | null; orders: KdsOrder[] } = {
    ok: false,
    error: "Not loaded",
    orders: []
  };

  try {
    health = await fetchHealthCheck();
    ordersResult = await fetchOrdersForDashboard();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected dashboard failure";
    console.error("[dashboard] render:error", message);
    health = { ok: false, message };
    ordersResult = { ok: false, error: message, orders: [] };
  }

  console.log("[dashboard] render:done", {
    healthOk: health.ok,
    ordersCount: ordersResult.orders.length,
    ordersOk: ordersResult.ok
  });

  return <KDSDashboardClient health={health} ordersResult={ordersResult} />;
}
