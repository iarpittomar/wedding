import { useEffect, useRef, useState } from "react";
import { Blessings } from "./components/Blessings";
import { Events } from "./components/Events";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { OpeningCard } from "./components/OpeningCard";
import { Petals } from "./components/motifs";
import { Rsvp } from "./components/Rsvp";
import { ScratchNote } from "./components/ScratchNote";
import { SiteNav } from "./components/SiteNav";
import { Story } from "./components/Story";
import { hasOpenedInvitation } from "./invitationSession";

type Phase = "sealed" | "opening" | "open";

export default function App() {
  const [phase, setPhase] = useState<Phase>(() =>
    hasOpenedInvitation() ? "open" : "sealed",
  );
  const headingRef = useRef<HTMLHeadingElement>(null);
  const openedByGuest = useRef(false);

  useEffect(() => {
    document.body.classList.toggle("is-locked", phase !== "open");
    return () => document.body.classList.remove("is-locked");
  }, [phase]);

  useEffect(() => {
    if (phase !== "open" || !openedByGuest.current) return;
    openedByGuest.current = false;
    headingRef.current?.focus({ preventScroll: true });
  }, [phase]);

  function finishOpening() {
    setPhase("open");
  }

  return (
    <>
      {phase !== "open" && (
        <OpeningCard
          onStart={() => {
            openedByGuest.current = true;
            window.scrollTo(0, 0);
            setPhase("opening");
          }}
          onDone={finishOpening}
        />
      )}
      <div className={`site site--${phase}`} inert={phase !== "open"}>
        <Petals />
        <SiteNav />
        <main>
          <Hero headingRef={headingRef} />
          <ScratchNote />
          <Story />
          <Events />
          <Gallery />
          <Blessings />
          <Rsvp />
        </main>
      </div>
    </>
  );
}
