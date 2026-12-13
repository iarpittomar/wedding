---
name: Envelope and scratch
overview: Replace the opening card with a tappable envelope that unfolds into the invitation, with a short paper sound on the tap. Between the hero and the story, add a gold-foil note guests scratch to reveal a message from Diliksha and Arpit.
todos:
  - id: envelope
    content: Replace the opening card with a 3D envelope, seal button, sound toggle, and paper-and-chime audio
    status: in_progress
  - id: scratch
    content: Add the gold-foil note between hero and story, with scratch, Read the note, and session memory
    status: pending
  - id: verify
    content: Verify envelope and scratch flows in the browser, including reduced motion and a narrow viewport
    status: pending
isProject: false
---

# Envelope opening and scratch note

The current first screen in [`src/components/OpeningCard.tsx`](src/components/OpeningCard.tsx) is a flat card that tips away. Guests who already opened it in this browser tab skip it via [`src/invitationSession.ts`](src/invitationSession.ts). That session behavior stays. The rest of the site stays as it is.

```mermaid
flowchart LR
  sealed[Closed envelope] -->|tap seal| opening[Flap opens and letter rises]
  opening --> site[Invitation site]
  site --> note[Gold foil note]
  note -->|scratch or Read the note| message[Personal message]
```

## Envelope

Replace the opening card with a centered ivory envelope in the same maroon, gold, and ivory palette. The seal is the button: a maroon wax disc with the existing monogram **D & A**. Above it, keep **शुभ विवाह** and a short line, “Tap the seal”.

On tap:

1. Play a short paper rustle, then a quiet gold chime, using the Web Audio API. The tap is the user gesture browsers require, so no audio file and no autoplay on load. If audio cannot start, the envelope still opens. Skip the sound when `prefers-reduced-motion` is set.
2. The flap folds open in 3D, the seal breaks, and a letter with the monogram rises out of the pocket.
3. The envelope fades and the existing site is the invitation. Focus still moves to the hero heading.

`prefers-reduced-motion` skips the 3D motion and opens immediately. A small “Sound on / Sound off” control sits beside the seal so the sound is easy to silence before the tap. Keyboard users can open with Enter or Space on the seal.

## Scratch note

Add a new section in [`src/App.tsx`](src/App.tsx) between `Hero` and `Story`: a card the width of the story column. The message is real text underneath a canvas painted as gold foil. Dragging with a finger or mouse clears the foil. At about half cleared, the foil fades and the whole message is visible.

Draft copy in [`src/content.ts`](src/content.ts), easy to edit later:

- Prompt: “A note from us”
- Hint: “Scratch to read”
- Message: “The letters always smelled faintly of rain. This one is simpler. We are getting married on 14 February 2027 at Caleum Athrava Palace, Jaipur, and we want you there for every song.”
- Sign-off: “Diliksha & Arpit”

A **Read the note** button reveals it in one step for keyboard users and for `prefers-reduced-motion`. Once revealed in this tab, session storage keeps it open so a refresh does not cover it again. Touch dragging will not scroll the page while the finger is on the foil.

## Files

- Rewrite [`src/components/OpeningCard.tsx`](src/components/OpeningCard.tsx) into the envelope, and replace the `.opening*` rules in [`src/index.css`](src/index.css).
- Add [`src/components/ScratchNote.tsx`](src/components/ScratchNote.tsx) and its styles.
- Add the note copy in [`src/content.ts`](src/content.ts), and place the section in [`src/App.tsx`](src/App.tsx).
- Extend [`src/invitationSession.ts`](src/invitationSession.ts) with a second key for the revealed note.

Then check both flows in the browser: seal tap with sound, reduced-motion open, scratch on desktop and a narrow viewport, and the Read the note button.