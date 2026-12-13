import { useState, type FormEvent } from "react";
import { content } from "../content";
import { loadBlessings, saveBlessings, type GuestBlessing } from "../guestStore";
import { Chapter } from "./Chapter";

type BlessingErrors = {
  name?: string;
  wish?: string;
};

export function Blessings() {
  const { blessings } = content;
  const [wishes, setWishes] = useState<GuestBlessing[]>(() => loadBlessings());
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");
  const [errors, setErrors] = useState<BlessingErrors>({});
  const [notice, setNotice] = useState("");
  const [freshId, setFreshId] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextName = name.trim();
    const nextWish = wish.trim();
    const nextErrors: BlessingErrors = {};
    if (!nextName) nextErrors.name = "Please add your name.";
    if (!nextWish) nextErrors.wish = "Please write a wish.";
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.wish) {
      setNotice("");
      return;
    }

    const entry: GuestBlessing = {
      id: crypto.randomUUID(),
      name: nextName,
      wish: nextWish,
      lang: /[\u0900-\u097F]/.test(nextWish) ? "hi" : "en",
    };
    const nextWishes = [entry, ...wishes];
    setWishes(nextWishes);
    setFreshId(entry.id);
    setName("");
    setWish("");
    setErrors({});
    const stored = saveBlessings(nextWishes);
    setNotice(
      stored
        ? "Your blessing is on the wall."
        : "Your blessing is on the wall for this visit. This browser did not store it.",
    );
  }

  return (
    <Chapter
      id={blessings.id}
      hindi={blessings.hindi}
      title={blessings.title}
      intro={blessings.prompt}
    >
      <form className="panel" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="blessing-name">{blessings.nameLabel}</label>
          <input
            id="blessing-name"
            name="name"
            value={name}
            maxLength={80}
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "blessing-name-error" : undefined}
            onChange={(event) => setName(event.target.value)}
          />
          {errors.name ? (
            <p id="blessing-name-error" className="field__error">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="blessing-wish">{blessings.wishLabel}</label>
          <textarea
            id="blessing-wish"
            name="wish"
            rows={3}
            value={wish}
            maxLength={320}
            aria-invalid={errors.wish ? true : undefined}
            aria-describedby={errors.wish ? "blessing-wish-error" : undefined}
            onChange={(event) => setWish(event.target.value)}
          />
          {errors.wish ? (
            <p id="blessing-wish-error" className="field__error">
              {errors.wish}
            </p>
          ) : null}
        </div>
        <button className="submit" type="submit">
          {blessings.submit}
        </button>
        <p className="sr-only" role="status">
          {notice}
        </p>
      </form>
      {notice ? <p className="panel__note">{notice}</p> : null}
      <ul className="wall">
        {wishes.map((item) => (
          <BlessingCard
            key={item.id}
            name={item.name}
            wish={item.wish}
            lang={item.lang}
            fresh={item.id === freshId}
          />
        ))}
        {blessings.seeded.map((item) => (
          <BlessingCard key={item.id} name={item.name} wish={item.wish} lang={item.lang} />
        ))}
      </ul>
    </Chapter>
  );
}

function BlessingCard({
  name,
  wish,
  lang,
  fresh = false,
}: {
  name: string;
  wish: string;
  lang: "en" | "hi";
  fresh?: boolean;
}) {
  return (
    <li>
      <figure className={fresh ? "wish wish--fresh" : "wish"}>
        <blockquote className={lang === "hi" ? "wish__text wish__text--hi" : "wish__text"} lang={lang}>
          {wish}
        </blockquote>
        <figcaption className="wish__name">{name}</figcaption>
      </figure>
    </li>
  );
}
