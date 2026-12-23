import type { Post } from '../domain/posts';
import { usePreferences, useText } from '../preferences/preferences';
import { ArticleCard } from './ArticleCard';
import { formatDay } from './dates';

interface Props {
  posts: readonly Post[];
  heading: 'h2' | 'h3';
}

export function PostGrid({ posts, heading }: Props) {
  const text = useText();
  const { lang } = usePreferences();
  return (
    <div className="article-grid">
      {posts.map((post) => (
        <ArticleCard
          key={post.id}
          article={post}
          meta={[
            formatDay(post.date, lang),
            text(post.tag),
            `${post.minutes} min`,
          ]}
          to={`/blog/${post.id}`}
          heading={heading}
        />
      ))}
    </div>
  );
}
