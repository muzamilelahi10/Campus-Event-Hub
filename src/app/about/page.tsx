export default function AboutPage() {
  const siteName = process.env.CAMPUS_EVENT_SITE_NAME ?? "Campus Event Hub";
  return (
    <section className="container about-grid">
      <div>
        <p className="eyebrow">About the project</p>
        <h1>{siteName}</h1>
      </div>
      <div>
        <p>Campus Event Hub is a simple Next.js application for discovering university activities. It brings workshops, seminars, meetups, and cultural events into one accessible catalogue.</p>
        <p>The project demonstrates App Router pages, a shared layout, server-rendered local data, a dynamic route, a client-side interactive search component, route handlers, environment variables, and custom error handling.</p>
      </div>
    </section>
  );
}
