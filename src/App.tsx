import { useEffect, useRef, useState } from "react";
import { weddingAudio } from "./audio";
// import { CelebrationCover } from "./components/CelebrationCover";
import { ClosingSection } from "./components/ClosingSection";
import { CountdownSection } from "./components/CountdownSection";
import { CoupleSection } from "./components/CoupleSection";
import { DressCodeSection } from "./components/DressCodeSection";
import { HeroBooth } from "./components/HeroBooth";
import { LocationSection } from "./components/LocationSection";
import { OpeningGate } from "./components/OpeningGate";
import { RsvpSection } from "./components/RsvpSection";
import { SaveTheDate } from "./components/SaveTheDate";
import { ScheduleSection } from "./components/ScheduleSection";
import { ScrollIndicator } from "./components/ScrollIndicator";
import { SiteHeader } from "./components/SiteHeader";
import { WelcomeLetter } from "./components/WelcomeLetter";
import { type Lang } from "./content";

function getInitialLang(): Lang {
  try {
    const param = new URLSearchParams(window.location.search)
      .get("lang")
      ?.trim()
      .toLowerCase();
    if (param === "hi" || param === "hindi") return "hi";
    if (param === "en" || param === "english") return "en";
  } catch {
    /* Fall back to English if URLSearchParams is unavailable. */
  }
  return "en";
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [gateMounted, setGateMounted] = useState(true);
  const [stripDispensed, setStripDispensed] = useState(false);
  const [lang, setLang] = useState<Lang>(getInitialLang);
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
    window.scrollTo(0, 0);
    setOpened(true);
    weddingAudio.playOpenChime();
    weddingAudio.startAmbient();
    setMusicPlaying(true);

    window.setTimeout(() => {
      setStripDispensed(true);
      headingRef.current?.focus({ preventScroll: true });
    }, 480);

    window.setTimeout(() => {
      setGateMounted(false);
    }, 1260);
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
        <CoupleSection lang={lang} />
        <SaveTheDate lang={lang} />
        <CountdownSection lang={lang} />
        {/* <CelebrationCover lang={lang} /> */}
        <ScheduleSection lang={lang} />
        <LocationSection lang={lang} />
        <DressCodeSection lang={lang} />
        <RsvpSection lang={lang} />
        <ClosingSection lang={lang} />
      </main>

      <ScrollIndicator lang={lang} active={opened} />
    </>
  );
}
