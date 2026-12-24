import portrait from '../assets/portrait.webp';
import { PORTRAIT } from '../content/portrait';
import { Art } from './Art';
import { MuseumPiece } from './MuseumPiece';

export function Portrait({ stars }: { stars: string }) {
  return (
    <div className="hero-art">
      <Art svg={stars} className="stars" />
      <MuseumPiece
        src={portrait}
        width={720}
        height={1080}
        alt={{
          it: 'Ritratto low-poly di Arnaldo',
          en: 'Low-poly portrait of Arnaldo',
        }}
        label={PORTRAIT}
      />
    </div>
  );
}
