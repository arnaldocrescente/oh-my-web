import type { Localized } from './localized';

export type CoverArt = 'desk' | 'stars' | 'wave' | 'cypress';

export interface PostBlock {
  heading?: string;
  text: string;
}

export interface Post {
  id: string;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  /** Drafts show up in `yarn dev` only, never in a production build. */
  draft: boolean;
  title: Localized;
  excerpt: Localized;
  tag: Localized;
  minutes: number;
  art: CoverArt;
  /** Posts are written in Italian only. */
  body: readonly PostBlock[];
}
