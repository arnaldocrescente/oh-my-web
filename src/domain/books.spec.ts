import { describe, expect, it } from 'vitest';

import { toBook, type BookEntry } from './books';
import { same } from './localized';

const entry: BookEntry = {
  id: 'ddia',
  shelf: 'professionale',
  title: 'DDIA',
  author: 'Martin Kleppmann',
};

describe('toBook', () => {
  it('needs only id, shelf, title and author', () => {
    const book = toBook(entry);
    expect(book).toMatchObject({
      title: same('DDIA'),
      author: same('Martin Kleppmann'),
      tag: { it: 'letto', en: 'read' },
    });
    expect(book.color).toMatch(/^#/);
    expect(book.goodreads).toBeUndefined();
  });

  it('keeps texts written in both languages', () => {
    const title = { it: 'Oceano mare', en: 'Ocean Sea' };
    expect(toBook({ ...entry, title }).title).toEqual(title);
  });

  it('shows the tag in place of the status', () => {
    const book = toBook({ ...entry, status: 'next', tag: 'saga' });
    expect(book.tag).toEqual(same('saga'));
    expect(book.status).toBe('next');
  });
});
