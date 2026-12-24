import { useEffect, useState } from "react";
import { content, type Lang } from "../content";

type ScrollIndicatorProps = {
  lang: Lang;
  active: boolean;
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.matches("input, textarea, select, [contenteditable='true']");
}

export function ScrollIndicator({ lang, active }: ScrollIndicatorProps) {
  const [onLight, setOnLight] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [onHero, setOnHero] = useState(true);

  useEffect(() => {
    let rafId = 0;

    function updateState() {
      rafId = 0;
      const probeY = Math.max(0, window.innerHeight - 44);
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section.screen"),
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
      setOnHero(window.scrollY < 140);

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const closingEl = document.getElementById("closing");
      const closingVisible = closingEl
        ? closingEl.getBoundingClientRect().top < window.innerHeight * 0.72
        : false;
      const nearBottom = maxScroll > 0 && window.scrollY >= maxScroll - 60;

      setAtEnd(closingVisible || nearBottom);
    }

    function scheduleUpdate() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateState);
      }
    }

    function onFocusIn(event: FocusEvent) {
      if (isEditableTarget(event.target)) setInputFocused(true);
    }

    function onFocusOut() {
      window.setTimeout(() => {
        if (!isEditableTarget(document.activeElement)) {
          setInputFocused(false);
        }
      }, 60);
    }

    updateState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    const mainEl = document.querySelector("main");
    const resizeObserver =
      mainEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;
    if (mainEl && resizeObserver) {
      resizeObserver.observe(mainEl);
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  function handleScrollNext() {
    const currentY = window.scrollY;
    const step = Math.round(window.innerHeight * 0.78);
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section.screen"),
    );

    const nextSection = sections.find((section) => {
      const absTop = section.getBoundingClientRect().top + currentY;
      return absTop > currentY + 60;
    });

    const targetY = nextSection
      ? Math.min(
          currentY + step,
          nextSection.getBoundingClientRect().top + currentY,
        )
      : Math.min(currentY + step, maxScroll);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: Math.min(targetY, maxScroll),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  const hidden = !active || atEnd || inputFocused;
  const toneClass = onLight ? "scroll-fab--on-light" : "scroll-fab--on-dark";
  const className = [
    "scroll-fab",
    toneClass,
    onHero && !hidden ? "scroll-fab--emphasis" : "",
    hidden ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const fadeClass = [
    "scroll-fade",
    onLight ? "scroll-fade--on-light" : "scroll-fade--on-dark",
    hidden ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div className={fadeClass} aria-hidden="true" />
      <button
        type="button"
        className={className}
        onClick={handleScrollNext}
        aria-label={content.hero.scrollDown[lang]}
        aria-hidden={hidden}
        tabIndex={hidden ? -1 : 0}
      >
        <span className="scroll-fab__badge" aria-hidden="true">
          <svg
            className="scroll-fab__icon"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              className="scroll-fab__chev scroll-fab__chev--top"
              d="M6.5 6.5 12 12l5.5-5.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="scroll-fab__chev scroll-fab__chev--bottom"
              d="M6.5 12.5 12 18l5.5-5.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="scroll-fab__label">{content.hero.scrollDown[lang]}</span>
      </button>
    </>
  );
}
