import { useParams } from 'react-router';

import { BOOKS } from '../content/library';
import { SECTIONS } from '../domain/sections';
import { useText } from '../preferences/preferences';
import { BookCover } from '../ui/BookCover';
import { Page } from '../ui/Page';
import { NotFoundPage } from './NotFoundPage';

export function BookPage() {
  const { id } = useParams();
  const text = useText();
  const book = BOOKS.find((b) => b.id === id);
  if (!book) return <NotFoundPage />;
  const section = SECTIONS.find((s) => s.id === book.shelf)!;

  return (
    <Page
      name={text(book.title)}
      crumbs={[text(section.label), text({ it: 'libri', en: 'books' })]}
      title={text(book.title)}
      subtitle={text(book.author)}
    >
      <div className="book-detail">
        <BookCover book={book} large />
        <div>
          <span className="tag">{text(book.tag)}</span>
          {book.note && <p className="note">{text(book.note)}</p>}
          {book.review && (
            <>
              <h3>{text({ it: 'La mia recensione', en: 'My review' })}</h3>
              <p>{text(book.review)}</p>
            </>
          )}
          {book.reviewsUrl && (
            <p>
              <a href={book.reviewsUrl}>
                {text({
                  it: 'Altre recensioni su Goodreads',
                  en: 'More reviews on Goodreads',
                })}
              </a>
            </p>
          )}
        </div>
      </div>
    </Page>
  );
}
