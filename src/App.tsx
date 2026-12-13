import { useEffect, useRef, useState } from "react";
import { weddingAudio } from "./audio";
import { ClosingSection } from "./components/ClosingSection";
import { DressCodeSection } from "./components/DressCodeSection";
import { HeroBooth } from "./components/HeroBooth";
import { LocationSection } from "./components/LocationSection";
import { OpeningGate } from "./components/OpeningGate";
import { RsvpSection } from "./components/RsvpSection";
import { SaveTheDate } from "./components/SaveTheDate";
import { ScheduleSection } from "./components/ScheduleSection";
import { SiteHeader } from "./components/SiteHeader";
import { WelcomeLetter } from "./components/WelcomeLetter";
import { type Lang } from "./content";
import { hasOpenedInvitation, rememberOpened } from "./invitationSession";

export default function App() {
  const [opened, setOpened] = useState(() => hasOpenedInvitation());
  const [gateMounted, setGateMounted] = useState(() => !hasOpenedInvitation());
  const [stripDispensed, setStripDispensed] = useState(() => hasOpenedInvitation());
  const [lang, setLang] = useState<Lang>("en");
  const [musicPlaying, setMusicPlaying] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.body.classList.toggle("is-locked", !opened);
    return () => document.body.classList.remove("is-locked");
  }, [opened]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      weddingAudio.stopAmbient();
    };
  }, []);

  function handleOpenGate() {
    rememberOpened();
    window.scrollTo(0, 0);
    setOpened(true);
    weddingAudio.playOpenChime();
    weddingAudio.startAmbient();
    setMusicPlaying(true);

    window.setTimeout(() => {
      setStripDispensed(true);
      headingRef.current?.focus({ preventScroll: true });
    }, 180);

    window.setTimeout(() => {
      setGateMounted(false);
    }, 780);
  }

  function handleToggleMusic() {
    const active = weddingAudio.toggleAmbient();
    setMusicPlaying(active);
  }

  return (
    <>
      {gateMounted ? <OpeningGate lang={lang} onOpen={handleOpenGate} /> : null}

      <SiteHeader
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "hi" : "en"))}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      <main inert={!opened}>
        <HeroBooth
          lang={lang}
          dispensed={stripDispensed}
          headingRef={headingRef}
        />
        <WelcomeLetter lang={lang} />
        <SaveTheDate lang={lang} />
        <ScheduleSection lang={lang} />
        <LocationSection lang={lang} />
        <DressCodeSection lang={lang} />
        <RsvpSection lang={lang} />
        <ClosingSection lang={lang} />
      </main>
    </>
  );
}
