import { same, type Localized } from './localized';

export type Shelf = 'personale' | 'professionale';
export type ReadingStatus = 'read' | 'reading' | 'next';

interface BookOptions {
  shelf: Shelf;
  /** Used in the page address. Defaults to the ISBN. */
  id?: string;
  /** Defaults to `read`. */
  status?: ReadingStatus;
  /** Shown in place of the status, for example the genre. */
  tag?: Localized;
  /** Drawn cover, for books whose picture is missing. */
  color?: string;
  note?: Localized;
  review?: Localized;
}

/** What is written by hand in the reading list. */
export type BookEntry = BookOptions &
  (
    | { isbn: string; title?: Localized; author?: Localized }
    | { isbn?: undefined; id: string; title: Localized; author: Localized }
  );

/** What Open Library knows about an ISBN. */
export interface BookRecord {
  title: string;
  authors: readonly string[];
  coverId: number | null;
}

export interface Book {
  id: string;
  shelf: Shelf;
  title: Localized;
  author: Localized;
  tag: Localized;
  color: string;
  coverUrl?: string;
  reviewsUrl?: string;
  note?: Localized;
  review?: Localized;
}

const STATUS_LABELS: Record<ReadingStatus, Localized> = {
  read: { it: 'letto', en: 'read' },
  reading: { it: 'in lettura', en: 'reading' },
  next: { it: 'prossimo', en: 'up next' },
};

const COLORS = ['#2c6b8f', '#a84a2f', '#4a5a3a', '#1f3a5a', '#7a3a3a'];

const colorFor = (id: string) => {
  const sum = [...id].reduce((total, char) => total + char.charCodeAt(0), 0);
  return COLORS[sum % COLORS.length]!;
};

export function toBook(entry: BookEntry, record?: BookRecord): Book {
  const title = entry.title ?? (record && same(record.title));
  const author =
    entry.author ??
    (record?.authors.length ? same(record.authors.join(', ')) : undefined);
  if (!title || !author) {
    throw new Error(
      `No title or author for ISBN ${entry.isbn}: run "yarn books:sync" or add them by hand`,
    );
  }
  const id = entry.isbn === undefined ? entry.id : (entry.id ?? entry.isbn);
  return {
    id,
    shelf: entry.shelf,
    title,
    author,
    tag: entry.tag ?? STATUS_LABELS[entry.status ?? 'read'],
    color: entry.color ?? colorFor(id),
    note: entry.note,
    review: entry.review,
    ...(record?.coverId && {
      // Open Library asks sites to load covers from its own server.
      coverUrl: `https://covers.openlibrary.org/b/id/${record.coverId}-L.jpg?default=false`,
    }),
    ...(entry.isbn && {
      reviewsUrl: `https://www.goodreads.com/search?q=${entry.isbn}`,
    }),
  };
}
