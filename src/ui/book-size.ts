import type { Book } from '../domain/books';

const TYPICAL_PAGES = 300;
/** The narrowest spine a title fits on, and the widest that is not a box. */
const [MIN_THICKNESS, MAX_THICKNESS] = [30, 78];

const thicknessOf = (pages = TYPICAL_PAGES) =>
  Math.min(MAX_THICKNESS, Math.max(MIN_THICKNESS, Math.round(24 + pages / 12)));

/** Heights are uneven, as on a real shelf, but never change between visits. */
export function sizeOf({
  id,
  pages,
  format,
}: Pick<Book, 'id' | 'pages' | 'format'>) {
  const seed = [...id].reduce(
    (hash, char) => (hash * 31 + char.charCodeAt(0)) % 997,
    7,
  );
  const height = 270 + (seed % 5) * 8;
  // Audiobook covers are square.
  const width = format === 'audiobook' ? height : (height * 2) / 3;
  return { height, width, thickness: thicknessOf(pages) };
}

/** Rough measures of `.spine-title` in books.css, at its normal size. */
const CHARS_PER_LINE = 22;
const LINE_WIDTH = 17.25;

/** Whether the title needs more lines than a spine this thick can hold. */
export function isCrowded(title: string, thickness: number) {
  return Math.ceil(title.length / CHARS_PER_LINE) * LINE_WIDTH > thickness;
}
