import { READING_LABEL, type Book } from '../domain/books';
import { useText } from '../preferences/preferences';

interface Props {
  book: Book;
  /** The spine has no room for the words: there the ribbon speaks alone. */
  labelled?: boolean;
}

/** A ribbon that sticks out of the books being read right now. */
export function Bookmark({ book, labelled }: Props) {
  const text = useText();
  if (book.status !== 'reading') return null;
  return (
    <span className="bookmark" aria-hidden={!labelled}>
      {labelled && text(READING_LABEL)}
    </span>
  );
}
