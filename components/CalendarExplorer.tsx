"use client";

import { useMemo, useState } from "react";
import type { ScienceCalendarEvent } from "@/lib/types";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

export function CalendarExplorer({ events }: { events: ScienceCalendarEvent[] }) {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [selectedDate, setSelectedDate] = useState(
    `${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
  );
  const visibleEvents = useMemo(
    () => events.filter((event) => event.date.startsWith(String(month).padStart(2, "0"))),
    [events, month]
  );
  const selected = events.find((event) => event.date === selectedDate) || visibleEvents[0];

  return (
    <div className="calendar-layout">
      <div className="month-tabs" role="tablist" aria-label="Calendar months">
        {monthNames.map((name, itemIndex) => (
          <button
            className={month === itemIndex + 1 ? "active-tab" : ""}
            key={name}
            type="button"
            onClick={() => {
              const nextMonth = itemIndex + 1;
              setMonth(nextMonth);
              setSelectedDate(`${String(nextMonth).padStart(2, "0")}-01`);
            }}
          >
            {name.slice(0, 3)}
          </button>
        ))}
      </div>
      <div className="day-grid">
        {visibleEvents.map((event) => (
          <button
            className={event.date === selectedDate ? "day-cell selected" : "day-cell"}
            key={event.date}
            type="button"
            onClick={() => setSelectedDate(event.date)}
          >
            {Number(event.date.slice(3))}
          </button>
        ))}
      </div>
      <aside className="event-detail">
        <p className="kicker">{selected.date}</p>
        <h2>{selected.title}</h2>
        <p>
          <strong>{selected.year}</strong> · {selected.description}
        </p>
      </aside>
    </div>
  );
}
