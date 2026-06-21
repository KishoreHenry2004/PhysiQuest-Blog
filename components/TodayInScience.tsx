import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { getCalendarEvent } from "@/lib/calendar";

export function TodayInScience() {
  const event = getCalendarEvent();

  return (
    <section className="science-today" aria-labelledby="today-science-title">
      <div>
        <p className="kicker">On this day in science</p>
        <h2 id="today-science-title">{event.title}</h2>
        <p>
          <strong>{event.year}</strong> · {event.description}
        </p>
      </div>
      <Link className="button-link" href="/calendar">
        <CalendarDays aria-hidden="true" size={18} />
        Open calendar
      </Link>
    </section>
  );
}
