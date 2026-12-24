import { useEffect, useId, useRef, useState } from 'react';

import { localized, type Text } from '../domain/localized';
import type { MuseumLabel } from '../domain/museum-label';
import { useText } from '../preferences/preferences';

interface Props {
  src: string;
  width?: number;
  height?: number;
  alt: Text;
  label: MuseumLabel;
}

/** A picture with its title. A click opens the full museum label. */
export function MuseumPiece({ src, width, height, alt, label }: Props) {
  const pick = useText();
  const text = (value: Text) => pick(localized(value));
  const [open, setOpen] = useState(false);
  const piece = useRef<HTMLElement>(null);
  const labelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!piece.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <figure className="museum-piece" ref={piece}>
      <img src={src} width={width} height={height} alt={text(alt)} />
      <button
        type="button"
        aria-expanded={open}
        aria-controls={labelId}
        onClick={() => setOpen(!open)}
      >
        <span className="plate">
          <span>
            <cite>{text(label.title)}</cite>
            <small>{text(label.summary)}</small>
          </span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 7.6v.1" />
          </svg>
        </span>
      </button>
      <figcaption id={labelId} hidden={!open}>
        {label.artist && (
          <p className="artist">
            {text(label.artist)} {label.life && <span>({label.life})</span>}
          </p>
        )}
        <p className="work">
          <cite>{text(label.title)}</cite>
          {label.year && `, ${text(label.year)}`}
        </p>
        {label.facts.map((fact) => (
          <p className="fact" key={text(fact)}>
            {text(fact)}
          </p>
        ))}
        <p className="story">{text(label.text)}</p>
        {label.version && <p className="fact">{text(label.version)}</p>}
      </figcaption>
    </figure>
  );
}
