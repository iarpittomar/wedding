import { useState } from "react";
import { content, type WeddingEvent } from "../content";
import { Chapter } from "./Chapter";

export function Events() {
  const { events } = content;
  const [selectedId, setSelectedId] = useState(events.items[0].id);
  const selected = events.items.find((item) => item.id === selectedId) ?? events.items[0];

  function moveSelection(direction: 1 | -1) {
    const index = events.items.findIndex((item) => item.id === selected.id);
    const next = events.items[(index + direction + events.items.length) % events.items.length];
    setSelectedId(next.id);
    document.getElementById(`event-tab-${next.id}`)?.focus();
  }

  return (
    <Chapter id={events.id} hindi={events.hindi} title={events.title} intro={events.intro}>
      <div className="itinerary">
        <div
          className="itinerary__list"
          role="tablist"
          aria-label="Celebrations"
          aria-orientation="vertical"
        >
          {events.items.map((item) => {
            const selectedTab = item.id === selected.id;
            return (
              <button
                key={item.id}
                id={`event-tab-${item.id}`}
                className="itinerary__tab"
                type="button"
                role="tab"
                aria-selected={selectedTab}
                aria-controls="event-panel"
                tabIndex={selectedTab ? 0 : -1}
                onClick={() => setSelectedId(item.id)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                    event.preventDefault();
                    moveSelection(1);
                  }
                  if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    moveSelection(-1);
                  }
                  if (event.key === "Home") {
                    event.preventDefault();
                    setSelectedId(events.items[0].id);
                    document.getElementById(`event-tab-${events.items[0].id}`)?.focus();
                  }
                  if (event.key === "End") {
                    event.preventDefault();
                    const last = events.items[events.items.length - 1];
                    setSelectedId(last.id);
                    document.getElementById(`event-tab-${last.id}`)?.focus();
                  }
                }}
              >
                <span className={`swatch swatch--${item.dress.swatch}`} aria-hidden="true" />
                <span className="itinerary__copy">
                  <span className="itinerary__day">{item.day}</span>
                  <span className="itinerary__name">{item.name}</span>
                  <span className="itinerary__hindi" lang="hi">
                    {item.hindi}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <EventDetail event={selected} />
      </div>
    </Chapter>
  );
}

function EventDetail({ event }: { event: WeddingEvent }) {
  return (
    <article
      key={event.id}
      id="event-panel"
      className="detail"
      role="tabpanel"
      aria-labelledby={`event-tab-${event.id}`}
    >
      <p className="detail__hindi" lang="hi">
        {event.hindi}
      </p>
      <h3 className="detail__name">{event.name}</h3>
      <dl className="detail__facts">
        <div>
          <dt>When</dt>
          <dd>
            {event.day}
            <span className="detail__time">{event.time}</span>
          </dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{event.place}</dd>
        </div>
        <div>
          <dt>Dress</dt>
          <dd className="dress">
            <span className={`swatch swatch--${event.dress.swatch}`} aria-hidden="true" />
            {event.dress.label}
          </dd>
        </div>
      </dl>
      <p className="detail__meaning">{event.meaning}</p>
    </article>
  );
}
