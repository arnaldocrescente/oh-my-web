import { POSTS } from '../content/posts';
import { isListedIn, type PostTag } from '../domain/posts';

export const visiblePosts = POSTS.filter(
  (post) => !post.draft || import.meta.env.DEV,
);

export const visiblePostsIn = (tag: PostTag) =>
  visiblePosts.filter((post) => isListedIn(post, tag));
