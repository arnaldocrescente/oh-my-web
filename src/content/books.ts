import { toBook, type Book, type BookEntry } from '../domain/books';
import entries from './books.json';

// JSON has no literal types: books.spec.ts checks what the compiler cannot.
export const BOOKS: readonly Book[] = (entries as BookEntry[]).map(toBook);
