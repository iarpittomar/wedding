import { type Side } from "./content";

const RSVP_KEY = "wedding-rsvp-v2";

export type SavedRsvp = {
  name: string;
  attending: boolean;
  side?: Side;
  guests: number;
  note: string;
};

function isSavedRsvp(value: unknown): value is SavedRsvp {
  if (!value || typeof value !== "object") return false;
  const reply = value as Partial<SavedRsvp>;
  return (
    typeof reply.name === "string" &&
    reply.name.trim().length > 0 &&
    typeof reply.attending === "boolean" &&
    (reply.side === undefined || reply.side === "bride" || reply.side === "groom") &&
    typeof reply.guests === "number" &&
    Number.isInteger(reply.guests) &&
    reply.guests >= 0 &&
    typeof reply.note === "string"
  );
}

export function loadRsvp(): SavedRsvp | null {
  try {
    const raw = localStorage.getItem(RSVP_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isSavedRsvp(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveRsvp(reply: SavedRsvp): boolean {
  try {
    localStorage.setItem(RSVP_KEY, JSON.stringify(reply));
    return true;
  } catch {
    return false;
  }
}
