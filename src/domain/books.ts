import { localized, type Localized, type Text } from './localized';

export type Shelf = 'personale' | 'professionale';
/** 0: finished, 1: being read, 2: to read. */
export type ReadingStatus = 0 | 1 | 2;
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
  /** Defaults to 0. A book being read has a bookmark. */
  read?: ReadingStatus;
  /** Nothing is shown when missing. */
  format?: BookFormat;
  /** For example the genre. Shown in place of “finished”. */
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
  read: ReadingStatus;
  format?: BookFormat;
  /** The genre and how far the reading is, as shown to the reader. */
  tag: Localized;
  color: string;
  pages?: number;
  note?: Localized;
  review?: Localized;
  cover?: string;
  goodreads?: string;
}

const STATUS_LABELS: Record<ReadingStatus, Localized> = {
  0: { it: 'completo', en: 'finished' },
  1: { it: 'sto leggendo', en: 'reading' },
  2: { it: 'lo leggerò', en: 'to read' },
};

export const FORMAT_LABELS: Record<BookFormat, Localized> = {
  paper: { it: 'cartaceo', en: 'paper book' },
  audiobook: { it: 'audiolibro', en: 'audiobook' },
};

export const READING_LABEL = STATUS_LABELS[1];

function tagOf({ tag, read = 0 }: BookEntry): Localized {
  const status = STATUS_LABELS[read];
  if (!tag) return status;
  const { it, en } = localized(tag);
  if (read === 0) return { it, en };
  return { it: `${it} · ${status.it}`, en: `${en} · ${status.en}` };
}

const COLORS = ['#2c6b8f', '#a84a2f', '#4a5a3a', '#1f3a5a', '#7a3a3a'];

const colorFor = (id: string) => {
  const sum = [...id].reduce((total, char) => total + char.charCodeAt(0), 0);
  return COLORS[sum % COLORS.length]!;
};

export function toBook(entry: BookEntry): Book {
  return {
    ...entry,
    read: entry.read ?? 0,
    title: localized(entry.title),
    author: localized(entry.author),
    tag: tagOf(entry),
    note: entry.note ? localized(entry.note) : undefined,
    review: entry.review ? localized(entry.review) : undefined,
    color: entry.color ?? colorFor(entry.id),
  };
}
