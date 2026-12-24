import { useState, type FormEvent } from "react";
import { content, type Lang, type Side } from "../content";
import {
  createRsvpId,
  loadRsvp,
  saveRsvp,
  type SavedRsvp,
} from "../guestStore";
import { CornerRosettes, RsvpMedallion } from "./ornaments";

type RsvpErrors = {
  name?: string;
  attending?: string;
};

function getSheetEndpoint(): string {
  const fromEnv = import.meta.env.VITE_RSVP_SHEET_URL;
  if (typeof fromEnv === "string" && fromEnv.trim().length > 0) {
    return fromEnv.trim();
  }
  return content.rsvp.sheetWebhookUrl.trim();
}

export function RsvpSection({ lang }: { lang: Lang }) {
  const [saved, setSaved] = useState<SavedRsvp | null>(() => loadRsvp());
  const [editing, setEditing] = useState(() => loadRsvp() === null);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "">("");
  const [side, setSide] = useState<Side>("bride");
  const [guests, setGuests] = useState("1");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [syncWarning, setSyncWarning] = useState(false);

  function startEdit(reply: SavedRsvp) {
    setName(reply.name);
    setAttending(reply.attending ? "yes" : "no");
    setSide(reply.side ?? "bride");
    setGuests(String(Math.max(1, reply.guests)));
    setNote(reply.note);
    setErrors({});
    setSyncWarning(false);
    setEditing(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const trimmed = name.trim();
    const nextErrors: RsvpErrors = {};
    if (!trimmed) {
      nextErrors.name =
        lang === "en" ? "Please enter your name." : "कृपया अपना नाम लिखें।";
    }
    if (attending !== "yes" && attending !== "no") {
      nextErrors.attending =
        lang === "en" ? "Please choose an option." : "कृपया एक ऑप्शन चुनें।";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const isYes = attending === "yes";
    const parsedGuests = Math.min(10, Math.max(1, Number(guests) || 1));
    const reply: SavedRsvp = {
      id: saved?.id ?? createRsvpId(),
      name: trimmed,
      attending: isYes,
      side: isYes ? side : undefined,
      guests: isYes ? parsedGuests : 0,
      note: note.trim(),
    };

    const endpoint = getSheetEndpoint();
    setSubmitting(true);
    setSyncWarning(false);

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          // text/plain avoids CORS preflight requests on Google Apps Script Web Apps
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            id: reply.id,
            timestamp: new Date().toISOString(),
            name: reply.name,
            attending: reply.attending ? "Yes" : "No",
            side: reply.side
              ? reply.side === "bride"
                ? "Bride (Diliksha)"
                : "Groom (Arpit)"
              : "-",
            guests: reply.guests,
            note: reply.note,
            language: lang,
          }),
        });
        if (!response.ok) {
          setSyncWarning(true);
        }
      } catch {
        setSyncWarning(true);
      }
    }

    saveRsvp(reply);
    setSaved(reply);
    setEditing(false);
    setSubmitting(false);
  }

  return (
    <section id="rsvp" className="screen screen--maroon rsvp">
      <CornerRosettes tone="light" />
      <div className="stage">
        <h2 className="heading-serif">{content.rsvp.title[lang]}</h2>
        <p className="rsvp__lead">{content.rsvp.lead[lang]}</p>

        <div className="rsvp-card">
          <RsvpMedallion position="top" />

          {saved && !editing ? (
            <div className="rsvp-confirm" role="status">
              <h3 className="rsvp-confirm__title">
                {content.rsvp.confirmedTitle[lang]}
              </h3>
              <p className="rsvp-confirm__copy">
                {(saved.attending
                  ? content.rsvp.confirmedYes[lang]
                  : content.rsvp.confirmedNo[lang]
                ).replace("{name}", saved.name)}
              </p>
              {saved.attending ? (
                <p className="rsvp-confirm__copy">
                  {lang === "hi"
                    ? `${saved.guests} लोग`
                    : `${saved.guests} ${saved.guests === 1 ? "guest" : "guests"}`}{" "}
                  ·{" "}
                  {content.rsvp.sides.find((s) => s.id === saved.side)?.label[lang]}
                </p>
              ) : null}
              {saved.note ? (
                <p className="rsvp-confirm__copy">“{saved.note}”</p>
              ) : null}
              {syncWarning ? (
                <p className="field__error">{content.rsvp.syncError[lang]}</p>
              ) : null}
              <button
                type="button"
                className="btn btn--maroon"
                onClick={() => startEdit(saved)}
              >
                {content.rsvp.editReply[lang]}
              </button>
            </div>
          ) : (
            <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="rsvp-name">{content.rsvp.nameLabel[lang]}</label>
                <input
                  id="rsvp-name"
                  type="text"
                  className="pill-input"
                  value={name}
                  placeholder={content.rsvp.namePlaceholder[lang]}
                  maxLength={80}
                  autoComplete="name"
                  disabled={submitting}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name ? <p className="field__error">{errors.name}</p> : null}
              </div>

              <fieldset className="field" disabled={submitting}>
                <legend>{content.rsvp.attendingLabel[lang]}</legend>
                <div className="radio-pills">
                  <label
                    className={
                      attending === "yes" ? "radio-pill is-selected" : "radio-pill"
                    }
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={attending === "yes"}
                      onChange={() => setAttending("yes")}
                    />
                    <span>{content.rsvp.yesLabel[lang]}</span>
                  </label>

                  <label
                    className={
                      attending === "no" ? "radio-pill is-selected" : "radio-pill"
                    }
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      checked={attending === "no"}
                      onChange={() => setAttending("no")}
                    />
                    <span>{content.rsvp.noLabel[lang]}</span>
                  </label>
                </div>
                {errors.attending ? (
                  <p className="field__error">{errors.attending}</p>
                ) : null}
              </fieldset>

              {attending === "yes" ? (
                <>
                  <fieldset className="field" disabled={submitting}>
                    <legend>{content.rsvp.sideLabel[lang]}</legend>
                    <div className="radio-pills">
                      {content.rsvp.sides.map((option) => (
                        <label
                          key={option.id}
                          className={
                            side === option.id
                              ? "radio-pill is-selected"
                              : "radio-pill"
                          }
                        >
                          <input
                            type="radio"
                            name="side"
                            value={option.id}
                            checked={side === option.id}
                            onChange={() => setSide(option.id)}
                          />
                          <span>{option.label[lang]}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="field">
                    <label htmlFor="rsvp-guests">
                      {content.rsvp.guestsLabel[lang]}
                    </label>
                    <select
                      id="rsvp-guests"
                      className="pill-input"
                      value={guests}
                      disabled={submitting}
                      onChange={(e) => setGuests(e.target.value)}
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={String(n)}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : null}

              <div className="field">
                <label htmlFor="rsvp-note">{content.rsvp.messageLabel[lang]}</label>
                <textarea
                  id="rsvp-note"
                  className="box-textarea"
                  rows={3}
                  value={note}
                  maxLength={320}
                  disabled={submitting}
                  placeholder={content.rsvp.messagePlaceholder[lang]}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn--maroon btn--full"
                disabled={submitting}
              >
                {submitting
                  ? content.rsvp.sending[lang]
                  : content.rsvp.submit[lang]}
              </button>
            </form>
          )}

          <RsvpMedallion position="bottom" />
        </div>
      </div>
    </section>
  );
}
