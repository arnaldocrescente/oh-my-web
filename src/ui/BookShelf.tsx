import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';

import { BOOKS } from '../content/books';
import type { Shelf } from '../domain/books';
import { useText } from '../preferences/preferences';

const CARDS_PER_STEP = 3;
const CARD_STRIDE = 222;

export function BookShelf({ shelf }: { shelf: Shelf }) {
  const text = useText();
  const viewport = useRef<HTMLDivElement>(null);
  const books = BOOKS.filter((book) => book.shelf === shelf);

  const scroll = (sign: 1 | -1) =>
    viewport.current?.scrollBy({
      left: sign * CARDS_PER_STEP * CARD_STRIDE,
      behavior: 'smooth',
    });

  return (
    <div className="book-carousel">
      <div className="bc-head">
        <span className="bc-count">
          {books.length} {text({ it: 'titoli', en: 'titles' })}
        </span>
        <div className="bc-controls">
          <button
            type="button"
            className="bc-btn"
            onClick={() => scroll(-1)}
            aria-label={text({ it: 'Libri precedenti', en: 'Previous books' })}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="bc-btn"
            onClick={() => scroll(1)}
            aria-label={text({ it: 'Libri successivi', en: 'Next books' })}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <div className="bc-viewport" ref={viewport} data-own-keys>
        {books.map((book) => (
          <Link className="book-card" key={book.id} to={`/libri/${book.id}`}>
            <span
              className="book-cover"
              style={{ '--cover': book.cover } as CSSProperties}
            >
              <span className="book-title">{text(book.title)}</span>
              <span className="book-author">{text(book.author)}</span>
            </span>
            <span className="book-tag">{text(book.tag)}</span>
            <span className="book-note">{text(book.note)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
