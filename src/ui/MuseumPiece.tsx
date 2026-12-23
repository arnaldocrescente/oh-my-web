import { localized, type Text } from '../domain/localized';
import type { MuseumLabel } from '../domain/museum-label';
import { useText } from '../preferences/preferences';

interface Props {
  src: string;
  width: number;
  height: number;
  alt: Text;
  label: MuseumLabel;
}

/** A picture with the card found next to it on a museum wall. */
export function MuseumPiece({ src, width, height, alt, label }: Props) {
  const pick = useText();
  const text = (value: Text) => pick(localized(value));
  return (
    <figure className="museum-piece">
      <img src={src} width={width} height={height} alt={text(alt)} />
      <figcaption>
        <div>
          <p className="artist">
            {text(label.artist)} <span>({label.life})</span>
          </p>
          <p className="work">
            <cite>{text(label.title)}</cite>, {text(label.year)}
          </p>
          {label.facts.map((fact) => (
            <p className="fact" key={text(fact)}>
              {text(fact)}
            </p>
          ))}
        </div>
        <div>
          <p>{text(label.text)}</p>
          <p className="fact">{text(label.version)}</p>
        </div>
      </figcaption>
    </figure>
  );
}
