import { content, type Lang } from "../content";
import { HeartIcon } from "./ornaments";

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
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label="Diliksha & Arpit">
        <HeartIcon className="brand-heart" />
        <span>{content.header.brand}</span>
      </a>

      <div className="site-header__controls">
        <button
          type="button"
          className="chrome-pill"
          onClick={onToggleLang}
          aria-label={lang === "en" ? "Switch language to Hindi" : "Switch language to English"}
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
