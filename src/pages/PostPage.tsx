import { useParams } from 'react-router';

import { visiblePosts } from '../navigation/visible-posts';
import { usePreferences, useText } from '../preferences/preferences';
import { ArticleView } from '../ui/ArticleView';
import { formatDay } from '../ui/dates';
import { RandomPostButton } from '../ui/RandomPostButton';
import { NotFoundPage } from './NotFoundPage';

export function PostPage() {
  const { id } = useParams();
  const { lang } = usePreferences();
  const text = useText();
  const post = visiblePosts.find((p) => p.id === id);
  if (!post) return <NotFoundPage />;

  return (
    <>
      <ArticleView
        article={post}
        crumbs={['blog']}
        meta={[
          formatDay(post.date, lang),
          text(post.tag),
          `${post.minutes} min`,
          ...(lang === 'en' ? ['in Italian'] : []),
        ]}
        lang="it"
      />
      <RandomPostButton currentId={post.id} />
    </>
  );
}
