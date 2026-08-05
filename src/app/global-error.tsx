"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[global-error]", error);
  }, [error]);

  return (
    <html lang="en-NP">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "var(--color-ink, #0a0b0c)",
          color: "var(--color-bone, #f2f0eb)",
          fontFamily: "var(--font-sans, system-ui, sans-serif)",
        }}
      >
        <main className="grid-lines flex min-h-screen items-center px-5 py-16">
          <div className="mx-auto w-full max-w-3xl border border-iron bg-graphite p-8 sm:p-12 lg:p-16">
            <div className="flex h-12 w-12 items-center justify-center border border-copper/40 bg-copper/10 text-xl text-copper" aria-hidden="true">
              !
            </div>
            <p className="eyebrow mt-8">System interruption</p>
            <h1 className="display-lg mt-6 max-w-[18ch]">This page could not finish loading.</h1>
            <p className="lead mt-6 max-w-[58ch]">
              Try the request once more. If it repeats, return to the homepage and use the contact route to report the page address.
            </p>

            {error.digest && (
              <p className="mt-6 font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-concrete">
                Error reference: {error.digest}
              </p>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-14 items-center justify-center bg-copper px-8 text-[0.9375rem] font-medium text-bone transition-colors hover:bg-copper-soft hover:text-ink"
              >
                Try again
              </button>
              <a
                href="/"
                className="inline-flex h-14 items-center justify-center border border-mist/25 px-8 text-[0.9375rem] font-medium text-bone transition-colors hover:border-bone/70"
              >
                Return home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
