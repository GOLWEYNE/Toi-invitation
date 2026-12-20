// "Add to calendar" links: Google Calendar URL and an .ics file (iPhone, Outlook, other apps).
import { startsAt, type EventData } from "./types";

const HOURS = 5; // assumed length of the toi

const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

function times(e: EventData) {
  const start = startsAt(e);
  return { start, end: new Date(start.getTime() + HOURS * 36e5) };
}

export function googleCalendarUrl(e: EventData, title: string) {
  const { start, end } = times(e);
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${utc(start)}/${utc(end)}`,
    location: `${e.venue.name}, ${e.venue.address}`,
    details: e.venue.gis_url,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function icsDataUrl(e: EventData, title: string) {
  const { start, end } = times(e);
  const body = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//toi-invitation//KZ", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${e.slug}-${e.date}@toi-invitation`,
    `DTSTAMP:${utc(start)}`, // fixed value so server and browser render the same link
    `DTSTART:${utc(start)}`,
    `DTEND:${utc(end)}`,
    `SUMMARY:${icsText(title)}`,
    `LOCATION:${icsText(`${e.venue.name}, ${e.venue.address}`)}`,
    `URL:${e.venue.gis_url}`,
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${icsText(title)}`, "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
}
