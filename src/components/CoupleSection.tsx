import { useState } from "react";
import { content, type Lang } from "../content";
import { useInView } from "../useInView";
import { CornerRosettes, LineBowDivider } from "./ornaments";

function HangingLantern({ className }: { className: string }) {
  return (
    <svg
      className={`couple-lantern ${className}`}
      viewBox="0 0 44 108"
      width="34"
      height="84"
      fill="none"
      aria-hidden="true"
    >
      <line x1="22" y1="0" x2="22" y2="28" stroke="#c89b4b" strokeWidth="1.2" opacity="0.55" />
      <path d="M15 32 Q22 25 29 32 Z" fill="rgba(200, 155, 75, 0.25)" stroke="#c89b4b" strokeWidth="1.2" />
      <rect x="13" y="32" width="18" height="4" rx="2" fill="rgba(200, 155, 75, 0.3)" stroke="#c89b4b" strokeWidth="1.1" />
      <ellipse cx="22" cy="52" rx="10" ry="13" fill="rgba(235, 194, 112, 0.22)" />
      <path
        d="M14 36 C11 44 11 60 14 68 H30 C33 60 33 44 30 36 Z"
        fill="rgba(255, 245, 214, 0.55)"
        stroke="#c89b4b"
        strokeWidth="1.2"
      />
      <line x1="22" y1="36" x2="22" y2="68" stroke="#c89b4b" strokeWidth="0.9" opacity="0.55" />
      <path
        d="M22 45 C24.5 49 24.5 54 22 57 C19.5 54 19.5 49 22 45 Z"
        fill="rgba(218, 152, 56, 0.65)"
      />
      <rect x="13" y="68" width="18" height="3.5" rx="1.75" fill="rgba(200, 155, 75, 0.32)" stroke="#c89b4b" strokeWidth="1" />
      <line x1="17" y1="71.5" x2="17" y2="86" stroke="#c89b4b" strokeWidth="1" opacity="0.55" />
      <line x1="22" y1="71.5" x2="22" y2="98" stroke="#c89b4b" strokeWidth="1" opacity="0.65" />
      <line x1="27" y1="71.5" x2="27" y2="84" stroke="#c89b4b" strokeWidth="1" opacity="0.55" />
      <circle cx="22" cy="100" r="2.2" fill="#c89b4b" opacity="0.7" />
    </svg>
  );
}

type PersonCardProps = {
  role: string;
  name: string;
  tagline: string;
  bio: string;
  photoSrc: string;
  fallbackSrc: string;
  fallbackClass: string;
  alt: string;
};

function PersonCard({
  role,
  name,
  tagline,
  bio,
  photoSrc,
  fallbackSrc,
  fallbackClass,
  alt,
}: PersonCardProps) {
  const [useFallback, setUseFallback] = useState(false);
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <article
      ref={ref}
      className={inView ? "couple-card is-visible" : "couple-card"}
    >
      <div className="couple-card__ring">
        <div className="couple-card__frame">
          <img
            src={useFallback ? fallbackSrc : photoSrc}
            alt={alt}
            loading="lazy"
            className={
              useFallback
                ? `couple-card__img ${fallbackClass}`
                : "couple-card__img"
            }
            onError={() => {
              if (!useFallback) setUseFallback(true);
            }}
          />
        </div>
      </div>

      <p className="couple-card__role">{role}</p>
      <h3 className="couple-card__name">{name}</h3>
      <p className="couple-card__tagline">{tagline}</p>
      <p className="couple-card__bio">{bio}</p>
    </article>
  );
}

export function CoupleSection({ lang }: { lang: Lang }) {
  const c = content.coupleSection;
  const { ref: usRef, inView: usInView } = useInView<HTMLElement>();

  return (
    <section id="couple" className="screen screen--ivory couple-sec">
      <CornerRosettes tone="dark" />
      <HangingLantern className="couple-lantern--left" />
      <HangingLantern className="couple-lantern--right" />

      <div className="stage">
        <p className="lead">{c.lead[lang]}</p>
        <h2 className="heading-serif">{c.title[lang]}</h2>

        <div className="couple-sec__stack">
          <PersonCard
            role={c.bride.role[lang]}
            name={c.bride.name[lang]}
            tagline={c.bride.tagline[lang]}
            bio={c.bride.bio[lang]}
            photoSrc={c.bride.photoSrc}
            fallbackSrc={c.bride.fallbackSrc}
            fallbackClass="couple-card__img--bride-fallback"
            alt={c.bride.alt[lang]}
          />

          <LineBowDivider tone="dark" />

          <PersonCard
            role={c.groom.role[lang]}
            name={c.groom.name[lang]}
            tagline={c.groom.tagline[lang]}
            bio={c.groom.bio[lang]}
            photoSrc={c.groom.photoSrc}
            fallbackSrc={c.groom.fallbackSrc}
            fallbackClass="couple-card__img--groom-fallback"
            alt={c.groom.alt[lang]}
          />

          <LineBowDivider tone="dark" />

          <article
            ref={usRef}
            className={usInView ? "couple-us is-visible" : "couple-us"}
          >
            <span className="couple-us__diamond" aria-hidden="true" />
            <h3 className="couple-us__title">{c.us.title[lang]}</h3>
            <p className="couple-us__body">{c.us.body1[lang]}</p>
            {c.us.body2[lang] ? (
              <p className="couple-us__body">{c.us.body2[lang]}</p>
            ) : null}
            <p className="couple-us__closing">{c.us.closing[lang]}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
