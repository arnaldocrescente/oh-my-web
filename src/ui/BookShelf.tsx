import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import { Link } from 'react-router';

import { BOOKS } from '../content/books';
import {
  FORMAT_LABELS,
  STATUS_LABELS,
  type Book,
  type Shelf,
} from '../domain/books';
import {
  searchBooks,
  shuffleBooks,
  sortBooks,
  surnameOf,
  type ShelfOrder,
} from '../domain/shelf-order';
import { stepOf } from '../navigation/key-intent';
import { usePreferences, useText } from '../preferences/preferences';
import { isCrowded, sizeOf } from './book-size';
import { BookCover } from './BookCover';
import { AudiobookBadge, BookFormat } from './BookFormat';
import { ReadingMark } from './ReadingMark';
import { ShelfControls } from './ShelfControls';
import { Stepper } from './Stepper';

/** Same values as `.shelf-row` in books.css. */
const GAP = 3;
const PADDING = 12;

export function BookShelf({ shelf }: { shelf: Shelf }) {
  const text = useText();
  const { keys, lang } = usePreferences();
  const viewport = useRef<HTMLUListElement>(null);
  const focusCover = useRef(false);
  const [current, setCurrent] = useState(0);
  const [order, setOrder] = useState<ShelfOrder>('shelf');
  const [shuffled, setShuffled] = useState<readonly Book[]>([]);
  const [query, setQuery] = useState('');

  const books = useMemo(() => {
    const own = BOOKS.filter((book) => book.shelf === shelf);
    const ordered = {
      shelf: () => own,
      title: () => sortBooks(own, 'title', lang),
      author: () => sortBooks(own, 'author', lang),
      random: () => shuffled,
    }[order]();
    return searchBooks(ordered, query);
  }, [shelf, order, shuffled, query, lang]);
  const book = books[current];
  const blurb = book?.note ?? book?.review;

  const arrange = (next: ShelfOrder) => {
    if (next === 'random') {
      setShuffled(shuffleBooks(BOOKS.filter((b) => b.shelf === shelf)));
    }
    setOrder(next);
    setCurrent(0);
  };

  const search = (next: string) => {
    setQuery(next);
    setCurrent(0);
  };

  const select = (index: number, moveFocus: boolean) => {
    if (index < 0 || index >= books.length || index === current) return;
    focusCover.current = moveFocus;
    setCurrent(index);
  };

  const centerCurrent = () => {
    const row = viewport.current;
    if (!row || !book) return;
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
  }, [current, books]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      // Hands the keys back to the navigation between sections.
      (document.activeElement as HTMLElement | null)?.blur();
      return;
    }
    const step = stepOf(event.nativeEvent, keys);
    if (!step) return;
    event.preventDefault();
    select(current + step, true);
  };

  return (
    <div className="bookshelf">
      <ShelfControls
        order={order}
        onOrder={arrange}
        query={query}
        onQuery={search}
      />
      <Stepper
        index={current}
        count={books.length}
        onStep={(step) => select(current + step, false)}
        labels={{
          previous: text({ it: 'Libro precedente', en: 'Previous book' }),
          next: text({ it: 'Libro successivo', en: 'Next book' }),
        }}
      />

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
        {book ? (
          <>
            <h3>
              <Link to={`/libri/${book.id}`} tabIndex={-1}>
                {text(book.title)}
              </Link>
            </h3>
            <p className="byline">
              {text(book.author)}, {text(book.tag)}
              {book.read === 2 && <span className="to-read-dot" />}
              <BookFormat book={book} />
            </p>
            {blurb && <p className="note">{text(blurb)}</p>}
          </>
        ) : (
          <p className="note">
            {text({ it: 'Nessun libro trovato.', en: 'No books found.' })}
          </p>
        )}
      </div>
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
  const name = [
    book.title,
    book.read !== 0 && STATUS_LABELS[book.read],
    book.format === 'audiobook' && FORMAT_LABELS.audiobook,
  ]
    .filter((part) => part !== false)
    .map(text)
    .join(', ');
  const style = {
    '--height': `${height}px`,
    '--width': `${width}px`,
    '--thickness': `${thickness}px`,
    '--cover': book.color,
  } as CSSProperties;

  return (
    <li
      className="shelf-book"
      style={style}
      data-open={open || undefined}
      data-read={book.read}
    >
      <div className="volume">
        <button
          type="button"
          className="spine"
          onClick={onOpen}
          tabIndex={-1}
          aria-hidden={open}
          aria-label={name}
        >
          <ReadingMark book={book} />
          <span
            className="spine-title"
            data-crowded={isCrowded(text(book.title), thickness) || undefined}
          >
            {text(book.title)}
          </span>
          <span className="spine-author">{surnameOf(text(book.author))}</span>
          <AudiobookBadge book={book} />
        </button>
        <Link
          to={`/libri/${book.id}`}
          className="face"
          tabIndex={open ? 0 : -1}
          aria-hidden={!open}
          aria-label={name}
        >
          <BookCover book={book} active={open} />
          <AudiobookBadge book={book} />
          <ReadingMark book={book} labelled />
        </Link>
      </div>
    </li>
  );
}
