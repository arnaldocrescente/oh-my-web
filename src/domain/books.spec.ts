import { describe, expect, it } from 'vitest';

import { toBook } from './books';
import { same } from './localized';

const isbn = '9781449373320';
const record = { title: 'DDIA', authors: ['Martin Kleppmann'], coverId: 42 };

describe('toBook', () => {
  it('needs only an ISBN and a shelf', () => {
    expect(toBook({ isbn, shelf: 'professionale' }, record)).toMatchObject({
      id: isbn,
      title: same('DDIA'),
      author: same('Martin Kleppmann'),
      tag: { it: 'letto', en: 'read' },
      coverUrl: 'https://covers.openlibrary.org/b/id/42-L.jpg?default=false',
      reviewsUrl: `https://www.goodreads.com/search?q=${isbn}`,
    });
  });

  it('prefers what is written by hand', () => {
    const entry = {
      isbn,
      shelf: 'professionale',
      title: same('Mine'),
    } as const;
    expect(toBook(entry, record).title).toEqual(same('Mine'));
  });

  it('has no cover picture when Open Library has none', () => {
    const book = toBook(
      { isbn, shelf: 'professionale' },
      { ...record, coverId: null },
    );
    expect(book.coverUrl).toBeUndefined();
  });

  it('fails when the book was never synced', () => {
    expect(() => toBook({ isbn, shelf: 'professionale' })).toThrow(
      /books:sync/,
    );
  });
});
