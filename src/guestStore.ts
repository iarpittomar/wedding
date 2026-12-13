import { content, type EventId, type Side } from "./content";

const BLESSINGS_KEY = "wedding-blessings";
const RSVP_KEY = "wedding-rsvp";

export type GuestBlessing = {
  id: string;
  name: string;
  wish: string;
  lang: "en" | "hi";
};

export type SavedRsvp = {
  name: string;
  side: Side;
  guests: number;
  events: EventId[];
  note: string;
};

const eventIds = new Set<string>(content.events.items.map((item) => item.id));

function isEventId(value: string): value is EventId {
  return eventIds.has(value);
}

function isGuestBlessing(value: unknown): value is GuestBlessing {
  if (!value || typeof value !== "object") return false;
  const wish = value as Partial<GuestBlessing>;
  return (
    typeof wish.id === "string" &&
    typeof wish.name === "string" &&
    typeof wish.wish === "string" &&
    (wish.lang === "en" || wish.lang === "hi")
  );
}

function isSavedRsvp(value: unknown): value is SavedRsvp {
  if (!value || typeof value !== "object") return false;
  const reply = value as Partial<SavedRsvp>;
  return (
    typeof reply.name === "string" &&
    reply.name.trim().length > 0 &&
    (reply.side === "bride" || reply.side === "groom") &&
    typeof reply.guests === "number" &&
    Number.isInteger(reply.guests) &&
    reply.guests >= 1 &&
    Array.isArray(reply.events) &&
    reply.events.every((id) => typeof id === "string" && isEventId(id)) &&
    typeof reply.note === "string"
  );
}

export function loadBlessings(): GuestBlessing[] {
  try {
    const raw = localStorage.getItem(BLESSINGS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isGuestBlessing);
  } catch {
    return [];
  }
}

export function saveBlessings(wishes: GuestBlessing[]) {
  try {
    localStorage.setItem(BLESSINGS_KEY, JSON.stringify(wishes));
    return true;
  } catch {
    return false;
  }
}

export function loadRsvp(): SavedRsvp | null {
  try {
    const raw = localStorage.getItem(RSVP_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isSavedRsvp(parsed)) return null;
    const known = content.events.items
      .map((item) => item.id)
      .filter((id) => parsed.events.includes(id));
    return { ...parsed, events: known };
  } catch {
    return null;
  }
}

export function saveRsvp(reply: SavedRsvp) {
  try {
    localStorage.setItem(RSVP_KEY, JSON.stringify(reply));
    return true;
  } catch {
    return false;
  }
}
