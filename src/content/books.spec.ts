import { existsSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { BOOKS } from './books';

describe('books.json', () => {
  it('has a unique id per book', () => {
    expect(new Set(BOOKS.map((b) => b.id)).size).toBe(BOOKS.length);
  });

  it.each(BOOKS.map((book) => [book.id, book] as const))(
    '%s is complete',
    (_, book) => {
      expect(['personale', 'professionale']).toContain(book.shelf);
      for (const text of [book.title, book.author, book.tag]) {
        expect(text?.it).toBeTruthy();
        expect(text?.en).toBeTruthy();
      }
      for (const text of [book.note, book.review]) {
        if (text) expect(text.it && text.en).toBeTruthy();
      }
      expect(['paper', 'audiobook', undefined]).toContain(book.format);
      expect(['read', 'reading', 'next']).toContain(book.status);
      if (book.pages !== undefined) expect(book.pages).toBeGreaterThan(0);
      if (book.goodreads) expect(book.goodreads).toMatch(/^https:\/\//);
      if (book.cover && !book.cover.startsWith('https://')) {
        expect(existsSync(`public${book.cover}`)).toBe(true);
      }
    },
  );
});
