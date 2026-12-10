export default function LoadingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
      <div className="bg-surface space-y-2 rounded-lg border border-border p-6">
        <p data-type-role="eyebrow" className="text-muted">
          Loading
        </p>
        <p data-type-role="body-sm" className="text-muted">
          Preparing workspace…
        </p>
      </div>
    </main>
  );
}
