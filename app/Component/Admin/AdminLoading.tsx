export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-5xl" aria-busy="true" aria-label="Loading admin content">
      <div className="h-3 w-24 animate-pulse rounded bg-secondary" />
      <div className="mt-3 h-9 w-64 animate-pulse rounded bg-secondary" />
      <div className="mt-2 h-4 w-full max-w-md animate-pulse rounded bg-secondary" />
      <div className="mt-8 space-y-3 rounded-3xl border border-border bg-card p-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-14 animate-pulse rounded-xl bg-secondary" />
        ))}
      </div>
    </div>
  );
}
