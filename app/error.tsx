"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-6">
      <h2 className="font-sans text-xl text-foreground">Something went wrong</h2>
      <p className="mt-2 max-w-md text-center text-sm text-foreground-muted">
        {error.message}
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-[4px] border border-gold/50 px-6 py-2 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-gold hover:text-gold"
      >
        Try again
      </button>
    </div>
  );
}
