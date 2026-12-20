import events from "@/data/events.json";
import EventExplorer from "@/components/EventExplorer";

export default function EventsPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow"><span /> Campus calendar</p>
          <h1>Explore Events</h1>
          <p>Discover activities across campus and find the right experience for you.</p>
        </div>
      </section>
      <section className="container events-section">
        <EventExplorer events={events} />
      </section>
    </>
  );
}
