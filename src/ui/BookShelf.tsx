import { useRef } from 'react';
import { Link } from 'react-router';

import { BOOKS } from '../content/library';
import type { Shelf } from '../domain/books';
import { useText } from '../preferences/preferences';
import { BookCover } from './BookCover';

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
            <BookCover book={book} />
            <span className="book-tag">{text(book.tag)}</span>
            {book.note && <span className="book-note">{text(book.note)}</span>}
          </Link>
        ))}
      </div>
      <p className="credits">
        {text({
          it: 'Dati e copertine da ',
          en: 'Data and covers from ',
        })}
        <a href="https://openlibrary.org">Open Library</a>.
      </p>
    </div>
  );
}
