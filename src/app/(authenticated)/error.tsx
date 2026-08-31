"use client";

export default function AuthenticatedError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-fg">
          Something went wrong
        </h1>
        <p className="mt-1 text-sm text-muted">
          An unexpected error occurred while loading this page.
        </p>
      </div>
      <button
        onClick={reset}
        className="rounded-btn bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:opacity-90 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
      >
        Try again
      </button>
    </div>
  );
}
