import { useState, type CSSProperties } from 'react';

import type { Book } from '../domain/books';
import { useText } from '../preferences/preferences';

/** The real cover, laid over a drawn one that shows if the picture fails. */
export function BookCover({ book, large }: { book: Book; large?: boolean }) {
  const text = useText();
  const [failedUrl, setFailedUrl] = useState<string>();

  return (
    <span
      className={`book-cover ${large ? 'large' : ''}`}
      style={{ '--cover': book.color } as CSSProperties}
    >
      <span className="book-title">{text(book.title)}</span>
      <span className="book-author">{text(book.author)}</span>
      {book.coverUrl && book.coverUrl !== failedUrl && (
        <img
          src={book.coverUrl}
          alt=""
          loading="lazy"
          onError={() => setFailedUrl(book.coverUrl)}
        />
      )}
    </span>
  );
}
