import portrait from '../assets/portrait.webp';
import { useText } from '../preferences/preferences';
import { Art } from './Art';

export function Portrait({ stars }: { stars: string }) {
  const text = useText();
  return (
    <figure className="hero-art">
      <Art svg={stars} className="stars" />
      <img
        className="portrait"
        src={portrait}
        width="720"
        height="1080"
        alt={text({
          it: 'Ritratto low-poly di Arnaldo',
          en: 'Low-poly portrait of Arnaldo',
        })}
      />
      <figcaption>
        {text({
          it: 'ritratto low-poly, studio su fondo ocra',
          en: 'low-poly portrait, study on ochre',
        })}
      </figcaption>
    </figure>
  );
}
