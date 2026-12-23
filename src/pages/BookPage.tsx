import { useParams } from 'react-router';

import { BOOKS } from '../content/books';
import { SECTIONS } from '../domain/sections';
import { useText } from '../preferences/preferences';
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
        <div className="big-cover" style={{ background: book.cover }}>
          <div className="t">{text(book.title)}</div>
          <div className="a">{text(book.author)}</div>
        </div>
        <div>
          <span className="tag">{text(book.tag)}</span>
          <p className="note">{text(book.note)}</p>
          <h3>{text({ it: 'Recensione', en: 'Review' })}</h3>
          <p>{text(book.review)}</p>
        </div>
      </div>
    </Page>
  );
}
