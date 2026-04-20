"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error("[dashboard] error boundary", error);

  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <section className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-red-200">
        <h1 className="mb-2 text-3xl font-bold">KDS Dashboard</h1>
        <p className="mb-3">Dashboard failed to render.</p>
        <p className="mb-4 text-sm">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-white/10 px-4 py-2 text-white"
        >
          Retry
        </button>
      </section>
    </main>
  );
}
