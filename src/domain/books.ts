import type { Localized } from './localized';

export type Shelf = 'personale' | 'professionale';

export interface Book {
  id: string;
  shelf: Shelf;
  title: Localized;
  author: Localized;
  cover: string;
  tag: Localized;
  note: Localized;
  review: Localized;
}
