import type { Text } from './localized';

export interface MuseumLabel {
  artist: Text;
  /** Years of birth and death. */
  life: string;
  title: Text;
  year: Text;
  /** Series, technique, size, collection: one line each. */
  facts: readonly Text[];
  text: Text;
  /** What was done to the original. */
  version: Text;
}
