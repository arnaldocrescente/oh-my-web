import { useRef, useState, type KeyboardEvent } from 'react';

import type { ArticleImage } from '../domain/article';
import { localized } from '../domain/localized';
import { stepOf } from '../navigation/key-intent';
import { usePreferences, useText } from '../preferences/preferences';
import { MuseumPiece } from './MuseumPiece';
import { Stepper } from './Stepper';

/** One image is a plain picture, more are a carousel. */
export function Gallery({ images }: { images: readonly ArticleImage[] }) {
  const [only, second] = images;
  if (!only) return null;
  return second ? (
    <Carousel images={images} />
  ) : (
    <div className="gallery single">
      <Picture image={only} />
    </div>
  );
}

function Carousel({ images }: { images: readonly ArticleImage[] }) {
  const text = useText();
  const { keys } = usePreferences();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const step = (by: -1 | 1) => {
    const index = current + by;
    if (index < 0 || index >= images.length) return;
    setCurrent(index);
    const width = track.current?.clientWidth ?? 0;
    track.current?.scrollTo?.({ left: index * width, behavior: 'smooth' });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const by = stepOf(event.nativeEvent, keys);
    if (!by) return;
    event.preventDefault();
    step(by);
  };

  return (
    <div
      className="gallery"
      role="group"
      aria-roledescription="carousel"
      aria-label={text({ it: 'Immagini', en: 'Images' })}
      onKeyDown={onKeyDown}
      data-no-swipe
    >
      <div
        className="gallery-track"
        ref={track}
        tabIndex={0}
        onScrollEnd={({ currentTarget: { scrollLeft, clientWidth } }) => {
          // Also follows a swipe, which moves the track on its own.
          if (clientWidth) setCurrent(Math.round(scrollLeft / clientWidth));
        }}
      >
        {images.map((image) => (
          <Picture key={image.src} image={image} />
        ))}
      </div>
      <Stepper
        index={current}
        count={images.length}
        onStep={step}
        labels={{
          previous: text({ it: 'Immagine precedente', en: 'Previous image' }),
          next: text({ it: 'Immagine successiva', en: 'Next image' }),
        }}
      />
    </div>
  );
}

function Picture({ image }: { image: ArticleImage }) {
  const text = useText();
  if (image.label) {
    return <MuseumPiece src={image.src} alt={image.alt} label={image.label} />;
  }
  return (
    <figure>
      <img src={image.src} alt={text(localized(image.alt))} loading="lazy" />
      {image.caption && (
        <figcaption>{text(localized(image.caption))}</figcaption>
      )}
    </figure>
  );
}
