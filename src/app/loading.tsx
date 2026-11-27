export default function LoadingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
      <div className="bg-surface space-y-2 rounded-lg border border-border p-6">
        <p className="text-xs font-medium tracking-wider text-muted uppercase">
          Loading
        </p>
        <p className="text-sm text-muted">Preparing workspace…</p>
      </div>
    </main>
  );
}
