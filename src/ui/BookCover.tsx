import { useState, type CSSProperties } from 'react';

import type { Book } from '../domain/books';
import { useText } from '../preferences/preferences';
import { forgetCover } from './cover-cache';

interface Props {
  book: Book;
  /** The picture is only requested once the cover is in view. */
  active?: boolean;
  large?: boolean;
}

/** A drawn cover, replaced by the real one as soon as it has loaded. */
export function BookCover({ book, active = true, large }: Props) {
  const text = useText();
  const [settled, setSettled] = useState<{ url: string; ok: boolean }>();
  const url = book.cover;
  const status = settled?.url === url ? settled : undefined;
  const loading = active && url !== undefined && !status;

  return (
    <span
      className={`book-cover ${large ? 'large' : ''}`}
      data-format={book.format}
      style={{ '--cover': book.color } as CSSProperties}
    >
      {!status?.ok && (
        <>
          <span className="book-title">{text(book.title)}</span>
          <span className="book-author">{text(book.author)}</span>
        </>
      )}
      {url && (loading || status?.ok) && (
        <img
          src={url}
          alt=""
          referrerPolicy="no-referrer"
          data-loaded={status?.ok}
          onLoad={() => setSettled({ url, ok: true })}
          onError={() => {
            setSettled({ url, ok: false });
            void forgetCover(url);
          }}
        />
      )}
      {loading && (
        <span
          className="loader"
          role="status"
          aria-label={text({
            it: 'Carico la copertina',
            en: 'Loading the cover',
          })}
        />
      )}
    </span>
  );
}
