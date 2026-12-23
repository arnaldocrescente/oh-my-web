import { toBook, type Book, type BookRecord } from '../domain/books';
import { BOOK_ENTRIES } from './books';
import records from './books.generated.json';

const byIsbn: Record<string, BookRecord | undefined> = records;

export const BOOKS: readonly Book[] = BOOK_ENTRIES.map((entry) =>
  toBook(entry, entry.isbn ? byIsbn[entry.isbn] : undefined),
);
