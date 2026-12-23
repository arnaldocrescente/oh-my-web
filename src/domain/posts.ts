import type { Article } from './article';

/** Posts are written in Italian only. */
export interface Post extends Article {
  /** ISO date, yyyy-mm-dd. */
  date: string;
  /** Drafts show up in `yarn dev` only, never in a production build. */
  draft: boolean;
  minutes: number;
}
