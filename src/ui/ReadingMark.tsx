import { STATUS_LABELS, type Book } from '../domain/books';
import { useText } from '../preferences/preferences';

interface Props {
  book: Book;
  /** The spine has no room for the words: there the ribbon speaks alone. */
  labelled?: boolean;
}

/** A bookmark in the books being read, a grey dot on those still to read. */
export function ReadingMark({ book, labelled }: Props) {
  const text = useText();
  if (book.read === 0) return null;
  if (book.read === 2) return <span className="to-read-dot" />;
  return (
    <span className="bookmark" aria-hidden={!labelled}>
      {labelled && text(STATUS_LABELS[1])}
    </span>
  );
}
