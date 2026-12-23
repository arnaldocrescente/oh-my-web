import { describe, expect, it } from 'vitest';

import { toBook, type BookEntry } from './books';
import { searchBooks, shuffleBooks, sortBooks } from './shelf-order';

const book = (
  id: string,
  title: BookEntry['title'],
  author: BookEntry['author'],
) => toBook({ id, shelf: 'personale', title, author });

const books = [
  book('hp2', 'La camera dei segreti', 'J. K. Rowling'),
  book('hp10', 'Azkaban', 'J. K. Rowling'),
  book('cecita', { it: 'Cecità', en: 'Blindness' }, 'José Saramago'),
  book('ombra', 'L’ombra del vento', 'Carlos Ruiz Zafón'),
  book('dune', 'Dune', 'Frank Herbert'),
];
const ids = (list: { id: string }[]) => list.map((b) => b.id);

describe('sortBooks', () => {
  it('sorts by the title in the current language', () => {
    expect(ids(sortBooks(books, 'title', 'it'))).toEqual([
      'hp10',
      'cecita',
      'dune',
      'ombra',
      'hp2',
    ]);
    expect(ids(sortBooks(books, 'title', 'en'))[1]).toBe('cecita');
  });

  it('sorts by surname, leaving the books of an author in sequence', () => {
    expect(ids(sortBooks(books, 'author', 'it'))).toEqual([
      'dune',
      'hp2',
      'hp10',
      'cecita',
      'ombra',
    ]);
  });
});

describe('shuffleBooks', () => {
  it('moves the books around without losing any', () => {
    const shuffled = ids(shuffleBooks(books, () => 0));
    expect(shuffled).not.toEqual(ids(books));
    expect(shuffled.toSorted()).toEqual(ids(books).toSorted());
  });
});

describe('searchBooks', () => {
  const find = (query: string) => ids(searchBooks(books, query));

  it('looks in titles and authors, in any order', () => {
    expect(find('rowling')).toEqual(['hp2', 'hp10']);
    expect(find('segreti rowling')).toEqual(['hp2']);
    expect(find('dune rowling')).toEqual([]);
  });

  it('ignores case, accents and apostrophes, and finds partial words', () => {
    expect(find('CECITA')).toEqual(['cecita']);
    expect(find("l'ombra zaf")).toEqual(['ombra']);
  });

  it('finds a title in the other language too', () => {
    expect(find('blindness')).toEqual(['cecita']);
  });

  it('keeps everything when nothing is typed', () => {
    expect(find('  ')).toHaveLength(books.length);
  });
});
