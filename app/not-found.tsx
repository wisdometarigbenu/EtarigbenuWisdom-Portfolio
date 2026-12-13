import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap inner">
      <h1>Page not found</h1>
      <Link href="/" className="btn primary">
        Back home
      </Link>
    </section>
  );
}
