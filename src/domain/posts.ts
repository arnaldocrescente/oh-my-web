import type { Article } from './article';
import type { SectionId } from './sections';

/** Where a post is listed. */
export type PostTag = 'blog' | 'personal' | 'professional';

/** Posts are written in Italian only. */
export interface Post extends Article {
  /** ISO date, yyyy-mm-dd. */
  date: string;
  /** Drafts show up in `yarn dev` only, never in a production build. */
  draft: boolean;
  /** The sections that list the post. Without tags, just the blog. */
  tags?: readonly PostTag[];
  minutes: number;
}

const SECTION_OF = {
  blog: 'blog',
  personal: 'personale',
  professional: 'professionale',
} as const satisfies Record<PostTag, SectionId>;

type Tagged = Pick<Post, 'tags'>;

const tagsOf = ({ tags }: Tagged): readonly PostTag[] =>
  tags?.length ? tags : ['blog'];

export const isListedIn = (post: Tagged, tag: PostTag) =>
  tagsOf(post).includes(tag);

/** The section a post goes back to: the blog, unless it is not listed there. */
export function homeOf(post: Tagged): { tag: PostTag; section: SectionId } {
  const tag = isListedIn(post, 'blog') ? 'blog' : tagsOf(post)[0]!;
  return { tag, section: SECTION_OF[tag] };
}
