import Link from "next/link";
import events from "@/data/events.json";

export default function HomePage() {
  const featured = events.slice(0, 3);
  return (
    <>
      <section className="hero-shell">
        <div className="container hero">
          <div className="hero-content">
            <p className="eyebrow"><span /> Discover campus life</p>
            <h1>Find what happens <em>next.</em></h1>
            <p className="hero-copy">Explore workshops, seminars, meetups, and cultural activities designed to help you learn, connect, and grow.</p>
            <div className="actions">
              <Link className="button button-primary" href="/events">
                Browse events
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <Link className="button button-secondary" href="/about">About the hub</Link>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true"><span>M</span><span>A</span><span>S</span></div>
              <p><strong>Join the community</strong><br />4 curated opportunities</p>
            </div>
          </div>
          <div className="hero-calendar" aria-label="Featured upcoming event">
            <div className="calendar-top">
              <p>UPCOMING</p>
              <span>JAN 2027</span>
            </div>
            <div className="calendar-date">
              <strong>18</strong>
              <div><span>Sunday</span><b>10:00 AM</b></div>
            </div>
            <div className="calendar-card">
              <span className="tag">Technology</span>
              <h2>Modern Web Development</h2>
              <p><span className="pin" aria-hidden="true" /> CS Lab 3</p>
              <Link href="/events/web-development-workshop">View event <span>→</span></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> Featured this month</p><h2>Popular events</h2></div>
          <Link className="view-link" href="/events">View all events <span>→</span></Link>
        </div>
        <div className="grid">
          {featured.map((event) => (
            <article className="card" key={event.id}>
              <div className="event-card-image featured-card-image">
                <img src={event.image} alt="" loading="lazy" />
              </div>
              <div className="card-top">
                <span className="tag">{event.category}</span>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </div>
              <h3>{event.title}</h3>
              <p className="card-description">{event.description}</p>
              <div className="card-meta"><span>{event.date}</span><span>{event.location}</span></div>
              <Link className="card-link" href={`/events/${event.id}`}>View details</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
