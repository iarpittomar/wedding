import { useEffect, useState } from "react";
import { content, type SectionId } from "../content";

export function SiteNav() {
  const [active, setActive] = useState<SectionId | null>(null);
  const { monogram, joining } = content.couple;

  useEffect(() => {
    const sections = content.nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let next: SectionId | null = null;
        let best = 0;
        for (const item of content.nav) {
          const ratio = ratios.get(item.id) ?? 0;
          if (ratio > best) {
            best = ratio;
            next = item.id;
          }
        }
        setActive(next);
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="Invitation">
      <a className="nav__brand" href="#top">
        <span>{monogram[0]}</span>
        <span aria-hidden="true">{joining}</span>
        <span>{monogram[1]}</span>
        <span className="sr-only">
          {content.couple.bride.full} and {content.couple.groom.full}
        </span>
      </a>
      <ul className="nav__links">
        {content.nav.map((item) => (
          <li key={item.id}>
            <a
              className="nav__link"
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              <span>{item.label}</span>
              <span className="nav__hindi" lang="hi">
                {item.hindi}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
