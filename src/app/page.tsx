import Link from "next/link";
import events from "@/data/events.json";

export default function HomePage() {
  const featured = events.slice(0, 3);
  return (
    <>
      <section className="container hero">
        <div>
          <p className="eyebrow">Discover · Connect · Participate</p>
          <h1>Discover your next campus experience.</h1>
          <p className="hero-copy">Find workshops, networking sessions, cultural activities, and career seminars happening across your campus.</p>
          <div className="actions">
            <Link className="button button-primary" href="/events">Browse events</Link>
            <Link className="button button-secondary" href="/about">About the hub</Link>
          </div>
        </div>
        <div className="hero-visual">
          <span className="tag">Upcoming this month</span>
          <strong>{events.length} campus events</strong>
          <p>New opportunities for learning and connection</p>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div><p className="eyebrow">Featured</p><h2>Popular events</h2></div>
          <Link className="card-link" href="/events">View all events →</Link>
        </div>
        <div className="grid">
          {featured.map((event) => (
            <article className="card" key={event.id}>
              <span className="tag">{event.category}</span>
              <h3>{event.title}</h3>
              <p>{event.date}<br />{event.location}</p>
              <Link className="card-link" href={`/events/${event.id}`}>View details →</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
