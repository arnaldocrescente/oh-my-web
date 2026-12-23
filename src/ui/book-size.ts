import type { Book } from '../domain/books';

const TYPICAL_PAGES = 300;
/** The narrowest spine a title fits on, and the widest that is not a box. */
const [MIN_THICKNESS, MAX_THICKNESS] = [30, 78];

const thicknessOf = (pages = TYPICAL_PAGES) =>
  Math.min(MAX_THICKNESS, Math.max(MIN_THICKNESS, Math.round(24 + pages / 12)));

/** Heights are uneven, as on a real shelf, but never change between visits. */
export function sizeOf({ id, pages }: Pick<Book, 'id' | 'pages'>) {
  const seed = [...id].reduce(
    (hash, char) => (hash * 31 + char.charCodeAt(0)) % 997,
    7,
  );
  const height = 270 + (seed % 5) * 8;
  return { height, width: (height * 2) / 3, thickness: thicknessOf(pages) };
}
