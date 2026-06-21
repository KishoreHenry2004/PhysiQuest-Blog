import { CalendarExplorer } from "@/components/CalendarExplorer";
import { buildMetadata } from "@/lib/seo";
import { scienceCalendarEvents } from "@/lib/calendar";

export const metadata = buildMetadata({
  title: "Science Calendar",
  description: "Explore a year-round calendar of physics and science milestones.",
  path: "/calendar"
});

export default function CalendarPage() {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="kicker">Science calendar</p>
        <h1>Every date has a discovery trail.</h1>
        <p>
          Browse 366 date records across physics, astronomy, cosmology, instruments, and space science.
        </p>
      </section>
      <CalendarExplorer events={scienceCalendarEvents} />
    </main>
  );
}
