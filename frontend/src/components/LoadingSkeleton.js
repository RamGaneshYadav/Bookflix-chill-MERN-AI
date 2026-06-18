const LoadingSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 px-4 py-8 sm:px-6">
    {Array.from({ length: 8 }).map((_, index) => (
      <div key={index} className="animate-pulse rounded-3xl bg-slate-800 p-6">
        <div className="mb-4 h-64 w-full rounded-2xl bg-slate-700" />
        <div className="h-5 w-3/4 rounded bg-slate-700" />
        <div className="mt-3 h-4 w-1/2 rounded bg-slate-700" />
      </div>
    ))}
  </div>
);

export default LoadingSkeleton;
