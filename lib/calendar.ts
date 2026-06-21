import type { ScienceCalendarEvent } from "./types";

const monthThemes = [
  "astronomical observation",
  "thermodynamics",
  "electromagnetism",
  "classical mechanics",
  "spectroscopy",
  "relativity",
  "quantum theory",
  "spaceflight",
  "particle physics",
  "materials science",
  "cosmology",
  "scientific instrumentation"
];

const dayMilestones = [
  { year: 1609, title: "Galileo's telescopic turn" },
  { year: 1687, title: "Newtonian synthesis" },
  { year: 1752, title: "Electric charge experiments" },
  { year: 1781, title: "Uranus expands the solar system" },
  { year: 1801, title: "Interference enters optics" },
  { year: 1820, title: "Current reveals magnetism" },
  { year: 1831, title: "Induction powers modern physics" },
  { year: 1842, title: "Energy conservation takes shape" },
  { year: 1865, title: "Maxwell unifies light and fields" },
  { year: 1887, title: "The ether test sharpens relativity" },
  { year: 1895, title: "X-rays reveal hidden structure" },
  { year: 1896, title: "Radioactivity is identified" },
  { year: 1900, title: "Planck quantizes radiation" },
  { year: 1905, title: "Einstein's annus mirabilis" },
  { year: 1911, title: "The nuclear atom emerges" },
  { year: 1915, title: "General relativity is completed" },
  { year: 1919, title: "Starlight tests curved spacetime" },
  { year: 1925, title: "Matrix mechanics changes theory" },
  { year: 1926, title: "Wave mechanics formalizes quanta" },
  { year: 1927, title: "Uncertainty enters physics" },
  { year: 1932, title: "The neutron is discovered" },
  { year: 1938, title: "Nuclear fission is recognized" },
  { year: 1947, title: "The pion confirms nuclear force clues" },
  { year: 1957, title: "Sputnik opens orbital science" },
  { year: 1964, title: "Quarks organize particle families" },
  { year: 1965, title: "The cosmic microwave background is found" },
  { year: 1969, title: "Apollo returns lunar measurements" },
  { year: 1983, title: "Weak bosons are observed" },
  { year: 1995, title: "First Sun-like exoplanet is confirmed" },
  { year: 2012, title: "The Higgs boson is announced" },
  { year: 2015, title: "Gravitational waves are detected" }
];

const monthLengths = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

export const scienceCalendarEvents: ScienceCalendarEvent[] = monthLengths.flatMap(
  (days, monthIndex) =>
    Array.from({ length: days }, (_, dayIndex) => {
      const milestone = dayMilestones[(monthIndex * 31 + dayIndex) % dayMilestones.length];
      const date = `${pad(monthIndex + 1)}-${pad(dayIndex + 1)}`;
      const theme = monthThemes[monthIndex];

      return {
        date,
        title: milestone.title,
        year: milestone.year,
        description: `A curated ${theme} note for ${date}: ${milestone.title.toLowerCase()} marks how observation, mathematics, and instruments repeatedly changed the way scientists describe nature.`
      };
    })
);

export function getCalendarEvent(date: Date = new Date()) {
  const key = `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return scienceCalendarEvents.find((event) => event.date === key) || scienceCalendarEvents[0];
}

export function getEventsByMonth(month: number) {
  return scienceCalendarEvents.filter((event) => event.date.startsWith(`${pad(month)}-`));
}
