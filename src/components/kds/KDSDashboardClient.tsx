"use client";

import { useMemo } from "react";
import { KDSBoard } from "@/components/kds/KDSBoard";
import { LanguageSwitcher } from "@/components/kds/LanguageSwitcher";
import { KdsOrder } from "@/components/kds/types";
import { useLanguage } from "@/hooks/useLanguage";

type KDSDashboardClientProps = {
  health: {
    ok: boolean;
    message: string;
  };
  ordersResult: {
    ok: boolean;
    error: string | null;
    orders: KdsOrder[];
  };
};

export function KDSDashboardClient({ health, ordersResult }: KDSDashboardClientProps) {
  const { language, setLanguage, t } = useLanguage();

  const healthText = useMemo(() => {
    if (health.ok) {
      return t("connectionReady");
    }
    return health.message;
  }, [health.message, health.ok, t]);

  return (
    <main className="min-h-screen bg-[#0B0F19] p-6 text-slate-100 transition-opacity duration-200">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-white">{t("dashboard")}</h1>
        <div className="flex items-center gap-3">
          <LanguageSwitcher language={language} onChange={setLanguage} />
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] px-3 py-2">
            <p className="text-xs text-slate-300">{t("supabaseStatus")}</p>
            <p className={health.ok ? "text-sm text-green-400" : "text-sm text-amber-400"}>{healthText}</p>
          </div>
        </div>
      </div>

      {!ordersResult.ok && (
        <section className="mb-4 rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-red-200">
          <p className="font-semibold">{t("ordersError")}</p>
          <p>{ordersResult.error}</p>
        </section>
      )}

      <KDSBoard initialOrders={ordersResult.orders} t={t} />
    </main>
  );
}
