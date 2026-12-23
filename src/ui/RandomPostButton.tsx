import { useState, type CSSProperties } from 'react';
import { useNavigate } from 'react-router';

import { visiblePostsIn } from '../navigation/visible-posts';
import { useText } from '../preferences/preferences';

const SPARKS = 14;
const CAST_MS = 520;

const createSparks = (): CSSProperties[] =>
  Array.from({ length: SPARKS }, (_, i) => {
    const angle = (Math.PI * 2 * i) / SPARKS + Math.random() * 0.4;
    const distance = 80 + Math.random() * 100;
    return {
      '--dx': `${Math.cos(angle) * distance}px`,
      '--dy': `${Math.sin(angle) * distance}px`,
    } as CSSProperties;
  });

/** The golden wand: opens a post at random, never the current one. */
export function RandomPostButton({ currentId }: { currentId?: string }) {
  const text = useText();
  const navigate = useNavigate();
  const [sparks, setSparks] = useState<CSSProperties[]>([]);
  const candidates = visiblePostsIn('blog').filter(
    (post) => post.id !== currentId,
  );
  if (candidates.length < 2) return null;

  const cast = () => {
    if (sparks.length) return;
    setSparks(createSparks());
    const pick = candidates[Math.floor(Math.random() * candidates.length)]!;
    setTimeout(() => navigate(`/blog/${pick.id}`), CAST_MS);
  };
  const label = text({ it: 'Articolo a caso', en: 'Random post' });

  return (
    <button
      type="button"
      className={`fab-random ${sparks.length ? 'casting' : ''}`}
      onClick={cast}
      aria-label={label}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M9 23 L23 9" stroke="currentColor" strokeWidth="2.2" />
        <path d="M24 4 L24.8 7.2 L28 8 L24.8 8.8 L24 12 L23.2 8.8 L20 8 L23.2 7.2 Z" />
        <path d="M6 6 L6.5 7.5 L8 8 L6.5 8.5 L6 10 L5.5 8.5 L4 8 L5.5 7.5 Z" />
        <path d="M27 18 L27.4 19.4 L28.8 19.8 L27.4 20.2 L27 21.6 L26.6 20.2 L25.2 19.8 L26.6 19.4 Z" />
      </svg>
      <span className="label">{label}</span>
      {sparks.map((style, i) => (
        <i className="sparkle" style={style} key={i} />
      ))}
    </button>
  );
}
