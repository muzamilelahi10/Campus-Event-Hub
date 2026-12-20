import Link from "next/link";
import { notFound } from "next/navigation";
import events from "@/data/events.json";

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = events.find((item) => item.id === id);
  if (!event) notFound();
  return (
    <article className="container detail">
      <Link className="card-link" href="/events">← Back to events</Link>
      <div className="detail-image">
        <img src={event.image} alt={event.title} />
      </div>
      <span className="tag" style={{ display: "block", width: "fit-content", marginTop: "24px" }}>{event.category}</span>
      <h1>{event.title}</h1>
      <p className="hero-copy">{event.description}</p>
      <div className="meta">
        <span><strong>Date:</strong> {event.date}</span>
        <span><strong>Time:</strong> {event.time}</span>
        <span><strong>Location:</strong> {event.location}</span>
      </div>
      <h2>About this event</h2>
      <p className="hero-copy">{event.details}</p>
    </article>
  );
}
