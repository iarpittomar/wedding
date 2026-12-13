import { useState } from "react";
import { content, type GalleryIllustration, type GalleryPhoto } from "../content";
import { Chapter } from "./Chapter";
import { GalleryPlate } from "./illustrations";

export function Gallery() {
  const { gallery } = content;
  const plates: readonly (GalleryIllustration | GalleryPhoto)[] = [
    ...gallery.illustrations,
    ...gallery.photos,
  ];

  return (
    <Chapter id={gallery.id} hindi={gallery.hindi} title={gallery.title} intro={gallery.intro}>
      <ul className="gallery__grid">
        {plates.map((item) =>
          item.kind === "illustration" ? (
            <li key={item.id}>
              <figure className="frame">
                <div className="frame__art">
                  <GalleryPlate id={item.id} />
                </div>
                <figcaption>
                  <span className="frame__title">{item.title}</span>
                  <span className="frame__caption">{item.caption}</span>
                </figcaption>
              </figure>
            </li>
          ) : (
            <li key={item.src}>
              <PhotoFrame photo={item} />
            </li>
          ),
        )}
      </ul>
    </Chapter>
  );
}

function PhotoFrame({ photo }: { photo: GalleryPhoto }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="frame">
      <div className="frame__art">
        {failed ? (
          <p className="frame__missing">This photograph could not be loaded.</p>
        ) : (
          <img src={photo.src} alt={photo.alt} onError={() => setFailed(true)} />
        )}
      </div>
      <figcaption>
        <span className="frame__title">{photo.caption}</span>
      </figcaption>
    </figure>
  );
}
