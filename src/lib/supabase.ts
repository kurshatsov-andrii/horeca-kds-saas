import { createClient } from "@supabase/supabase-js";
import { KdsStatus } from "@/components/kds/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export const getSupabaseAdminClient = () => {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

export async function fetchHealthCheck() {
  console.log("[supabase] fetchHealthCheck:start");
  if (!supabase) {
    console.error("[supabase] missing env values");
    return { ok: false, message: "Set Supabase env values in .env.local" };
  }
  const { error } = await supabase.from("tenants").select("id").limit(1);
  if (error) {
    console.error("[supabase] fetchHealthCheck:error", error.message);
    return { ok: false, message: error.message };
  }
  console.log("[supabase] fetchHealthCheck:ok");
  return { ok: true, message: "Supabase connection ready" };
}

export type DashboardOrder = {
  id: string;
  status: KdsStatus;
  table_number: number;
  created_at: string;
};

export async function fetchOrdersForDashboard() {
  console.log("[supabase] fetchOrdersForDashboard:start");
  if (!supabase) {
    console.error("[supabase] fetchOrdersForDashboard:missing client");
    return {
      ok: false,
      error: "Set Supabase env values in .env.local",
      orders: [] as DashboardOrder[],
    };
  }

  try {
    const { data, error } = await supabase
      .from("orders")
      .select("id,status,table_number,created_at")
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) {
      console.error("[supabase] fetchOrdersForDashboard:query error", error.message);
      return { ok: false, error: error.message, orders: [] as DashboardOrder[] };
    }

    console.log("[supabase] fetchOrdersForDashboard:ok", data?.length ?? 0);
    const normalized = (data ?? []).map((row) => ({
      ...row,
      status: row.status === "prep" || row.status === "ready" ? row.status : "new",
    })) as DashboardOrder[];

    return { ok: true, error: null, orders: normalized };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected dashboard query error";
    console.error("[supabase] fetchOrdersForDashboard:exception", message);
    return { ok: false, error: message, orders: [] as DashboardOrder[] };
  }
}
