import { useEffect, useRef, useState } from "react";
import { content, type Lang } from "../content";
// import { HeartIcon } from "./ornaments";

type SiteHeaderProps = {
  lang: Lang;
  onToggleLang: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
};

export function SiteHeader({
  lang,
  onToggleLang,
  musicPlaying,
  onToggleMusic,
}: SiteHeaderProps) {
  const [hidden, setHidden] = useState(false);
  const [onLight, setOnLight] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    let rafId = 0;

    function updateHeaderState() {
      rafId = 0;
      const y = window.scrollY;
      const delta = y - lastYRef.current;

      if (y < 72) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastYRef.current = y;

      const probeY = 34;
      const sections = document.querySelectorAll<HTMLElement>(
        "main section.screen",
      );
      let activeLight = false;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeLight = !section.classList.contains("screen--maroon");
          break;
        }
      }
      setOnLight(activeLight);
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateHeaderState);
      }
    }

    updateHeaderState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const headerClass = [
    "site-header",
    onLight ? "site-header--on-light" : "site-header--on-dark",
    hidden ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClass}>
      <a
        className="site-header__brand"
        href="#top"
        aria-label={content.couple.display[lang]}
      >
        <img src="/art/new-logo.png" alt={content.couple.display[lang]} />
        {/* <HeartIcon className="brand-heart" />
        <span>{content.header.brand}</span> */}
      </a>

      <div className="site-header__controls">
        <button
          type="button"
          className="chrome-pill"
          onClick={onToggleLang}
          aria-label={
            lang === "en"
              ? "Switch language to Hindi"
              : "Switch language to English"
          }
        >
          {lang === "en" ? "EN / हिं" : "हिं / EN"}
        </button>

        <button
          type="button"
          className="chrome-pill chrome-pill--icon"
          aria-pressed={musicPlaying}
          aria-label={content.header.musicLabel[lang]}
          title={content.header.musicLabel[lang]}
          onClick={onToggleMusic}
        >
          <span className="wave-bars" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>
  );
}
