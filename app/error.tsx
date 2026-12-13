"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="wrap inner">
      <h1>Unable to load this page</h1>
      <button onClick={reset} className="btn">
        Try again
      </button>
    </section>
  );
}
