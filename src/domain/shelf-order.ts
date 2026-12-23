import type { Book } from './books';
import type { Lang } from './localized';

/** `shelf` is the order of `books.json`, which keeps sagas together. */
export const SHELF_ORDERS = ['shelf', 'title', 'author', 'random'] as const;
export type ShelfOrder = (typeof SHELF_ORDERS)[number];

export const surnameOf = (author: string) => author.split(' ').at(-1)!;

/** Books by the same author keep their place, so a saga stays in sequence. */
export function sortBooks(
  books: readonly Book[],
  by: 'title' | 'author',
  lang: Lang,
): Book[] {
  const { compare } = new Intl.Collator(lang, { numeric: true });
  const keyOf = (book: Book) =>
    by === 'title' ? book.title[lang] : surnameOf(book.author[lang]);
  return books.toSorted((a, b) => compare(keyOf(a), keyOf(b)));
}

export function shuffleBooks(
  books: readonly Book[],
  random: () => number = Math.random,
): Book[] {
  const shuffled = [...books];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
  }
  return shuffled;
}

/** Ignores case, accents and punctuation. */
const wordsOf = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

/**
 * Every word typed must start a word of the title, in either language, or of
 * the author.
 */
export function searchBooks(books: readonly Book[], query: string): Book[] {
  const wanted = wordsOf(query);
  return books.filter(({ title, author }) => {
    const words = [title.it, title.en, author.it, author.en].flatMap(wordsOf);
    return wanted.every((start) => words.some((w) => w.startsWith(start)));
  });
}
