export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
        <h1 className="mb-2 text-3xl font-bold text-white">KDS Dashboard</h1>
        <p className="text-white/80">Loading...</p>
      </section>
    </main>
  );
}
