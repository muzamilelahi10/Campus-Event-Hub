import events from "@/data/events.json";
import EventExplorer from "@/components/EventExplorer";

export default function EventsPage() {
  return (
    <section className="container section">
      <p className="eyebrow">Campus calendar</p>
      <h1 style={{ fontFamily: "var(--font-playfair)", fontSize: "52px", marginBottom: "8px" }}>Explore Events</h1>
      <p className="hero-copy">Search and filter the complete event catalogue.</p>
      <EventExplorer events={events} />
    </section>
  );
}
