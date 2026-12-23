import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import { Link } from 'react-router';

import { BOOKS } from '../content/library';
import type { Book, Shelf } from '../domain/books';
import { directionOf } from '../navigation/key-intent';
import { usePreferences, useText } from '../preferences/preferences';
import { BookCover } from './BookCover';

/** Same values as `.shelf-row` in books.css. */
const GAP = 3;
const PADDING = 12;

/** Real shelves are uneven: sizes vary by book, but never between visits. */
function sizeOf({ id }: Book) {
  const seed = [...id].reduce(
    (hash, char) => (hash * 31 + char.charCodeAt(0)) % 997,
    7,
  );
  const height = 270 + (seed % 5) * 8;
  return { height, width: (height * 2) / 3, thickness: 44 + (seed % 4) * 4 };
}

export function BookShelf({ shelf }: { shelf: Shelf }) {
  const text = useText();
  const { keys } = usePreferences();
  const viewport = useRef<HTMLUListElement>(null);
  const focusCover = useRef(false);
  const [current, setCurrent] = useState(0);
  const books = BOOKS.filter((book) => book.shelf === shelf);
  const book = books[current]!;

  const select = (index: number, moveFocus: boolean) => {
    if (index < 0 || index >= books.length || index === current) return;
    focusCover.current = moveFocus;
    setCurrent(index);
  };

  const centerCurrent = () => {
    const row = viewport.current;
    if (!row) return;
    // Every book before the open one is closed, so its place is known upfront.
    const left = books
      .slice(0, current)
      .reduce((total, b) => total + sizeOf(b).thickness + GAP, PADDING);
    const center = left + sizeOf(book).width / 2;
    row.scrollTo?.({ left: center - row.clientWidth / 2, behavior: 'smooth' });
  };

  useEffect(() => {
    centerCurrent();
    if (!focusCover.current) return;
    focusCover.current = false;
    viewport.current
      ?.querySelector<HTMLElement>('[data-open] a')
      ?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on selection
  }, [current]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      // Hands the keys back to the navigation between sections.
      (document.activeElement as HTMLElement | null)?.blur();
      return;
    }
    const direction = directionOf(event.nativeEvent, keys);
    if (direction !== 'left' && direction !== 'right') return;
    event.preventDefault();
    select(current + (direction === 'left' ? -1 : 1), true);
  };

  return (
    <div className="bookshelf">
      <div className="shelf-head">
        <span>
          {current + 1} / {books.length}
        </span>
        <div>
          <button
            type="button"
            onClick={() => select(current - 1, false)}
            aria-disabled={current === 0}
            aria-label={text({ it: 'Libro precedente', en: 'Previous book' })}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => select(current + 1, false)}
            aria-disabled={current === books.length - 1}
            aria-label={text({ it: 'Libro successivo', en: 'Next book' })}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <ul
        className="shelf-row"
        ref={viewport}
        onKeyDown={onKeyDown}
        onTransitionEnd={(event) => {
          // The row may have been too short to center the book while it opened.
          if (event.propertyName === 'width') centerCurrent();
        }}
        data-no-swipe
      >
        {books.map((item, index) => (
          <ShelfBook
            key={item.id}
            book={item}
            open={index === current}
            onOpen={() => select(index, true)}
          />
        ))}
      </ul>

      <div className="shelf-caption" aria-live="polite">
        <h3>
          <Link to={`/libri/${book.id}`} tabIndex={-1}>
            {text(book.title)}
          </Link>
        </h3>
        <p className="byline">
          {text(book.author)}, {text(book.tag)}
        </p>
        {book.note && <p className="note">{text(book.note)}</p>}
      </div>
      <p className="credits">
        {text({ it: 'Dati e copertine da ', en: 'Data and covers from ' })}
        <a href="https://openlibrary.org">Open Library</a>.
      </p>
    </div>
  );
}

interface ShelfBookProps {
  book: Book;
  open: boolean;
  onOpen: () => void;
}

/** A box with two faces: the spine, and the cover hinged on its right edge. */
function ShelfBook({ book, open, onOpen }: ShelfBookProps) {
  const text = useText();
  const { height, width, thickness } = sizeOf(book);
  const style = {
    '--height': `${height}px`,
    '--width': `${width}px`,
    '--thickness': `${thickness}px`,
    '--cover': book.color,
  } as CSSProperties;

  return (
    <li className="shelf-book" style={style} data-open={open || undefined}>
      <div className="volume">
        <button
          type="button"
          className="spine"
          onClick={onOpen}
          tabIndex={-1}
          aria-hidden={open}
          aria-label={text(book.title)}
        >
          <span className="spine-title">{text(book.title)}</span>
          <span className="spine-author">
            {text(book.author).split(' ').at(-1)}
          </span>
        </button>
        <Link
          to={`/libri/${book.id}`}
          className="face"
          tabIndex={open ? 0 : -1}
          aria-hidden={!open}
          aria-label={text(book.title)}
        >
          <BookCover book={book} active={open} />
        </Link>
      </div>
    </li>
  );
}
