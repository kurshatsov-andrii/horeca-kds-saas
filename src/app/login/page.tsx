export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center p-6">
      <section className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)] p-6">
        <h1 className="mb-4 text-2xl font-bold">Login</h1>
        <form className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-md border border-[var(--color-border)] bg-black/20 p-3"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-md border border-[var(--color-border)] bg-black/20 p-3"
          />
          <button
            type="submit"
            className="w-full rounded-md bg-[var(--color-accent)] p-3 font-semibold text-black"
          >
            Sign In
          </button>
        </form>
      </section>
    </main>
  );
}
