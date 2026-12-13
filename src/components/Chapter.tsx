import type { ReactNode } from "react";
import { useInView } from "../useInView";

type ChapterProps = {
  id: string;
  hindi: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

export function Chapter({ id, hindi, title, intro, children }: ChapterProps) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      className={inView ? "chapter is-in" : "chapter"}
      aria-labelledby={`${id}-title`}
    >
      <header className="chapter__head">
        <p className="eyebrow" lang="hi">
          {hindi}
        </p>
        <h2 id={`${id}-title`}>{title}</h2>
        {intro ? <p className="chapter__intro">{intro}</p> : null}
      </header>
      {children}
    </section>
  );
}
