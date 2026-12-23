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
      tag: { it: 'completo', en: 'finished' },
    });
    expect(book.color).toMatch(/^#/);
    expect(book.goodreads).toBeUndefined();
  });

  it('keeps texts written in both languages', () => {
    const title = { it: 'Oceano mare', en: 'Ocean Sea' };
    expect(toBook({ ...entry, title }).title).toEqual(title);
  });

  it('adds the status to the tag, unless the book is finished', () => {
    const tagWith = (read: BookEntry['read']) =>
      toBook({ ...entry, read, tag: 'saga' }).tag.it;
    expect(tagWith(0)).toBe('saga');
    expect(tagWith(1)).toBe('saga · sto leggendo');
    expect(tagWith(2)).toBe('saga · lo leggerò');
  });
});
