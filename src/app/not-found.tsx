import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container not-found">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1>Page not found</h1>
        <p className="hero-copy">The page you requested does not exist or may have moved.</p>
        <Link className="button button-primary" href="/">Return home</Link>
      </div>
    </section>
  );
}
