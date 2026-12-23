import { useParams } from 'react-router';

import { visiblePosts } from '../navigation/visible-posts';
import { usePreferences, useText } from '../preferences/preferences';
import { Art } from '../ui/Art';
import { formatDay } from '../ui/dates';
import { Page } from '../ui/Page';
import { HEROES } from '../ui/post-art';
import { RandomPostButton } from '../ui/RandomPostButton';
import { NotFoundPage } from './NotFoundPage';

/** Splits on *emphasis*: odd chunks are the emphasized ones. */
const withEmphasis = (text: string) =>
  text.split('*').map((chunk, i) => (i % 2 ? <em key={i}>{chunk}</em> : chunk));

export function PostPage() {
  const { id } = useParams();
  const { lang } = usePreferences();
  const text = useText();
  const post = visiblePosts.find((p) => p.id === id);
  if (!post) return <NotFoundPage />;

  return (
    <>
      <Page
        name={text(post.title)}
        crumbs={['blog']}
        title={text(post.title)}
        subtitle={text(post.excerpt)}
      >
        <Art className="article-hero" svg={HEROES[post.art]} />
        <div className="article-meta">
          <span>{formatDay(post.date, lang)}</span>
          <span>{text(post.tag)}</span>
          <span>{post.minutes} min</span>
          {lang === 'en' && <span>in Italian</span>}
        </div>
        <article className="article" lang="it">
          {post.body.map((block) => (
            <section key={block.text}>
              {block.heading && <h2>{block.heading}</h2>}
              <p>{withEmphasis(block.text)}</p>
            </section>
          ))}
        </article>
      </Page>
      <RandomPostButton currentId={post.id} />
    </>
  );
}
