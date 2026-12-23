import { POSTS } from '../content/posts';

export const visiblePosts = POSTS.filter(
  (post) => !post.draft || import.meta.env.DEV,
);
