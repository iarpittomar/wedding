const OPENED_KEY = "wedding-invitation-opened";
const NOTE_REVEALED_KEY = "wedding-invitation-note-revealed";

export function hasOpenedInvitation() {
  try {
    return sessionStorage.getItem(OPENED_KEY) === "1";
  } catch {
    return false;
  }
}

export function rememberOpened() {
  try {
    sessionStorage.setItem(OPENED_KEY, "1");
  } catch {
    /* Private browsing can block session storage. The card still closes. */
  }
}

export function hasRevealedNote() {
  try {
    return sessionStorage.getItem(NOTE_REVEALED_KEY) === "1";
  } catch {
    return false;
  }
}

export function rememberNoteRevealed() {
  try {
    sessionStorage.setItem(NOTE_REVEALED_KEY, "1");
  } catch {
    /* Private browsing can block session storage. The note still opens. */
  }
}
