import type { PostTag } from '../domain/posts';
import { visiblePostsIn } from '../navigation/visible-posts';
import { useText } from '../preferences/preferences';
import { PostGrid } from './PostGrid';

/** The posts tagged for a section other than the blog. Nothing without any. */
export function SectionPosts({ tag }: { tag: Exclude<PostTag, 'blog'> }) {
  const text = useText();
  const posts = visiblePostsIn(tag);
  if (posts.length === 0) return null;
  return (
    <>
      <h2>{text({ it: 'Articoli', en: 'Posts' })}</h2>
      <PostGrid posts={posts} heading="h3" />
    </>
  );
}
