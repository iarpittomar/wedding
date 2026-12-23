import { content } from "./content";

function escapeIcsText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatUtcStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

/**
 * Generates and downloads an RFC 5545 .ics calendar invite for the wedding day:
 * Sunday, 14 February 2027, 4:00 PM – 11:30 PM IST (UTC+05:30).
 */
export function downloadWeddingCalendarIcs() {
  const startUtc = "20270214T103000Z"; // 16:00 IST
  const endUtc = "20270214T180000Z"; // 23:30 IST
  const stamp = formatUtcStamp(new Date());
  const summary = `${content.couple.display.en} — Wedding`;
  const location = `${content.venue.name.en}, ${content.venue.city.en}`;
  const description = [
    content.letter.body.en,
    "",
    "Baraat & Vivah: 4:00 PM IST",
    "Reception: 8:00 PM IST",
    content.venue.parkingNote.en,
  ].join("\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Diliksha and Arpit//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:diliksha-arpit-wedding-20270214@jaipur`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n") + "\r\n"], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "diliksha-arpit-wedding.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
