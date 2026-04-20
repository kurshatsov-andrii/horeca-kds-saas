export default function BillingPage() {
  return (
    <main className="p-6">
      <h1 className="mb-6 text-3xl font-bold">Billing</h1>
      <section className="grid gap-4 md:grid-cols-3">
        {["Basic", "Pro", "Enterprise"].map((plan) => (
          <article
            key={plan}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] p-6"
          >
            <h2 className="mb-4 text-xl font-semibold">{plan}</h2>
            <button className="w-full rounded-md bg-[var(--color-accent)] p-3 font-semibold text-black">
              Choose {plan}
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}
