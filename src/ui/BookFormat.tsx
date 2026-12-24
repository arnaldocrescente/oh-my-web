import {
  FORMAT_LABELS,
  type Book,
  type BookFormat as Format,
} from '../domain/books';
import { useText } from '../preferences/preferences';

const GLYPHS: Record<Format, string> = {
  audiobook:
    'M4 15v-2a8 8 0 0 1 16 0v2M4 15a2 2 0 0 1 4 0v3a2 2 0 0 1-4 0zM16 15a2 2 0 0 1 4 0v3a2 2 0 0 1-4 0z',
  paper:
    'M12 7c-2-1.6-5-2-8-2v13c3 0 6 .4 8 2 2-1.6 5-2 8-2V5c-3 0-6 .4-8 2zv13',
};

const Glyph = ({ format }: { format: Format }) => (
  <svg className="format-glyph" viewBox="0 0 24 24" aria-hidden="true">
    <path d={GLYPHS[format]} />
  </svg>
);

/** Paper is what a shelf suggests anyway: only audiobooks stand out. */
export function AudiobookBadge({ book }: { book: Book }) {
  if (book.format !== 'audiobook') return null;
  return (
    <span className="audiobook-badge">
      <Glyph format="audiobook" />
    </span>
  );
}

export function BookFormat({ book }: { book: Book }) {
  const text = useText();
  if (!book.format) return null;
  return (
    <span className="book-format">
      <Glyph format={book.format} />
      {text(FORMAT_LABELS[book.format])}
    </span>
  );
}
