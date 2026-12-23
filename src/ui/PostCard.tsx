import type { Post } from '../domain/posts';
import { usePreferences, useText } from '../preferences/preferences';
import { ArticleCard } from './ArticleCard';
import { formatDay } from './dates';

interface Props {
  post: Post;
  heading: 'h2' | 'h3';
}

export function PostCard({ post, heading }: Props) {
  const text = useText();
  const { lang } = usePreferences();
  return (
    <ArticleCard
      article={post}
      meta={[formatDay(post.date, lang), text(post.tag), `${post.minutes} min`]}
      to={`/blog/${post.id}`}
      heading={heading}
    />
  );
}
