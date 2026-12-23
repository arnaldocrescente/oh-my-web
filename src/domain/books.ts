import { localized, type Localized, type Text } from './localized';

export type Shelf = 'personale' | 'professionale';
export type ReadingStatus = 'read' | 'reading' | 'next';
export type BookFormat = 'paper' | 'audiobook';

/** A book as written in `src/content/books.json`. */
export interface BookEntry {
  /** Used in the page address. */
  id: string;
  shelf: Shelf;
  title: Text;
  author: Text;
  /** Sets how thick the spine is. */
  pages?: number;
  /** Defaults to `read`. `reading` puts a bookmark in the book. */
  status?: ReadingStatus;
  /** Nothing is shown when missing. */
  format?: BookFormat;
  /** Shown in place of the status, for example the genre. */
  tag?: Text;
  note?: Text;
  review?: Text;
  /** An https link, or a path to a file in `public`. */
  cover?: string;
  goodreads?: string;
  /** Spine and drawn cover. */
  color?: string;
}

export interface Book {
  id: string;
  shelf: Shelf;
  title: Localized;
  author: Localized;
  status: ReadingStatus;
  format?: BookFormat;
  tag: Localized;
  color: string;
  pages?: number;
  note?: Localized;
  review?: Localized;
  cover?: string;
  goodreads?: string;
}

const STATUS_LABELS: Record<ReadingStatus, Localized> = {
  read: { it: 'letto', en: 'read' },
  reading: { it: 'in lettura', en: 'reading' },
  next: { it: 'prossimo', en: 'up next' },
};

export const FORMAT_LABELS: Record<BookFormat, Localized> = {
  paper: { it: 'cartaceo', en: 'paper book' },
  audiobook: { it: 'audiolibro', en: 'audiobook' },
};

export const READING_LABEL = STATUS_LABELS.reading;

const COLORS = ['#2c6b8f', '#a84a2f', '#4a5a3a', '#1f3a5a', '#7a3a3a'];

const colorFor = (id: string) => {
  const sum = [...id].reduce((total, char) => total + char.charCodeAt(0), 0);
  return COLORS[sum % COLORS.length]!;
};

export function toBook({ status = 'read', ...entry }: BookEntry): Book {
  return {
    ...entry,
    status,
    title: localized(entry.title),
    author: localized(entry.author),
    tag: entry.tag ? localized(entry.tag) : STATUS_LABELS[status],
    note: entry.note ? localized(entry.note) : undefined,
    review: entry.review ? localized(entry.review) : undefined,
    color: entry.color ?? colorFor(entry.id),
  };
}
