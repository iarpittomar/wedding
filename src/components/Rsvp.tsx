import { useState, type FormEvent } from "react";
import { content, type EventId, type Side } from "../content";
import { loadRsvp, saveRsvp, type SavedRsvp } from "../guestStore";
import { Chapter } from "./Chapter";

type RsvpErrors = {
  name?: string;
  side?: string;
  guests?: string;
  events?: string;
};

export function Rsvp() {
  const { rsvp, events } = content;
  const [saved, setSaved] = useState<SavedRsvp | null>(() => loadRsvp());
  const [editing, setEditing] = useState(() => loadRsvp() === null);
  const [name, setName] = useState("");
  const [side, setSide] = useState<Side | "">("");
  const [guests, setGuests] = useState("1");
  const [chosen, setChosen] = useState<EventId[]>([]);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [notice, setNotice] = useState("");

  function beginEdit(reply: SavedRsvp) {
    setName(reply.name);
    setSide(reply.side);
    setGuests(String(reply.guests));
    setChosen(reply.events);
    setNote(reply.note);
    setErrors({});
    setNotice("");
    setEditing(true);
  }

  function toggleEvent(id: EventId) {
    setChosen((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextName = name.trim();
    const count = Number(guests);
    const nextErrors: RsvpErrors = {};
    if (!nextName) nextErrors.name = "Please tell us your name.";
    if (side !== "bride" && side !== "groom") nextErrors.side = "Please choose a side.";
    if (!Number.isInteger(count) || count < 1 || count > 20) {
      nextErrors.guests = "Please enter a guest count from 1 to 20.";
    }
    if (chosen.length === 0) nextErrors.events = "Please choose at least one celebration.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice("");
      return;
    }

    const reply: SavedRsvp = {
      name: nextName,
      side: side as Side,
      guests: count,
      events: events.items.map((item) => item.id).filter((id) => chosen.includes(id)),
      note: note.trim(),
    };
    const stored = saveRsvp(reply);
    setSaved(reply);
    setEditing(false);
    setNotice(
      stored
        ? ""
        : "Your reply is confirmed for this visit. This browser did not store it.",
    );
  }

  const confirmation = saved
    ? rsvp.confirmation.replace("{name}", saved.name)
    : "";

  return (
    <Chapter id={rsvp.id} hindi={rsvp.hindi} title={rsvp.title} intro={rsvp.intro}>
      {saved && !editing ? (
        <div className="confirm" role="status">
          <p className="confirm__thanks" lang="hi">
            धन्यवाद
          </p>
          <p className="confirm__line">{confirmation}</p>
          <dl className="confirm__facts">
            <div>
              <dt>Side</dt>
              <dd>{rsvp.sides.find((item) => item.id === saved.side)?.label}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>
                {saved.guests} {saved.guests === 1 ? "guest" : "guests"}
              </dd>
            </div>
            <div>
              <dt>Celebrations</dt>
              <dd>
                {events.items
                  .filter((item) => saved.events.includes(item.id))
                  .map((item) => item.name)
                  .join(", ")}
              </dd>
            </div>
            {saved.note ? (
              <div>
                <dt>Note</dt>
                <dd>{saved.note}</dd>
              </div>
            ) : null}
          </dl>
          {notice ? <p className="panel__note">{notice}</p> : null}
          <button className="submit submit--quiet" type="button" onClick={() => beginEdit(saved)}>
            Change your reply
          </button>
        </div>
      ) : (
        <form className="panel" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="rsvp-name">{rsvp.nameLabel}</label>
            <input
              id="rsvp-name"
              name="name"
              value={name}
              maxLength={80}
              autoComplete="name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "rsvp-name-error" : undefined}
              onChange={(event) => setName(event.target.value)}
            />
            {errors.name ? (
              <p id="rsvp-name-error" className="field__error">
                {errors.name}
              </p>
            ) : null}
          </div>

          <fieldset className="field">
            <legend>{rsvp.sideLabel}</legend>
            <div className="choices">
              {rsvp.sides.map((item) => (
                <label key={item.id} className="choice">
                  <input
                    type="radio"
                    name="side"
                    value={item.id}
                    checked={side === item.id}
                    onChange={() => setSide(item.id)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
            {errors.side ? <p className="field__error">{errors.side}</p> : null}
          </fieldset>

          <div className="field">
            <label htmlFor="rsvp-guests">{rsvp.guestsLabel}</label>
            <input
              id="rsvp-guests"
              name="guests"
              type="number"
              inputMode="numeric"
              min={1}
              max={20}
              value={guests}
              aria-invalid={errors.guests ? true : undefined}
              aria-describedby={errors.guests ? "rsvp-guests-error" : undefined}
              onChange={(event) => setGuests(event.target.value)}
            />
            {errors.guests ? (
              <p id="rsvp-guests-error" className="field__error">
                {errors.guests}
              </p>
            ) : null}
          </div>

          <fieldset className="field">
            <legend>{rsvp.eventsLabel}</legend>
            <div className="choices">
              {events.items.map((item) => (
                <label key={item.id} className="choice">
                  <input
                    type="checkbox"
                    name="events"
                    value={item.id}
                    checked={chosen.includes(item.id)}
                    onChange={() => toggleEvent(item.id)}
                  />
                  <span>
                    {item.name}
                    <span className="choice__meta">{item.day}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.events ? <p className="field__error">{errors.events}</p> : null}
          </fieldset>

          <div className="field">
            <label htmlFor="rsvp-note">
              {rsvp.noteLabel} <span className="field__hint">{rsvp.noteOptional}</span>
            </label>
            <textarea
              id="rsvp-note"
              name="note"
              rows={3}
              value={note}
              maxLength={400}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>

          <button className="submit" type="submit">
            {rsvp.submit}
          </button>
        </form>
      )}
    </Chapter>
  );
}
