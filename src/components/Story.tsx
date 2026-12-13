import { content } from "../content";
import { Chapter } from "./Chapter";

export function Story() {
  const { story } = content;

  return (
    <Chapter id={story.id} hindi={story.hindi} title={story.title}>
      <ol className="story__list">
        {story.beats.map((beat) => (
          <li key={beat.id} className="beat">
            <span className="beat__mark" aria-hidden="true" />
            <p className="beat__when">{beat.when}</p>
            <h3 className="beat__title">{beat.title}</h3>
            <p className="beat__place">{beat.place}</p>
            <p className="beat__body">{beat.body}</p>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
