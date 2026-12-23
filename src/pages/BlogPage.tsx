import { Link } from 'react-router';

import { visiblePosts } from '../navigation/visible-posts';
import { usePreferences, useText } from '../preferences/preferences';
import { Art } from '../ui/Art';
import night from '../ui/art/writing-night.svg?raw';
import { formatDay } from '../ui/dates';
import { Illustration } from '../ui/Illustration';
import { Page } from '../ui/Page';
import { COVERS } from '../ui/post-art';
import { RandomPostButton } from '../ui/RandomPostButton';

export function BlogPage() {
  const text = useText();
  const { lang } = usePreferences();

  return (
    <>
      <Page
        name="blog"
        crumbs={['blog']}
        title={
          <>
            {text({ it: 'Appunti e', en: 'Notes and' })}{' '}
            <em>{text({ it: 'pagine.', en: 'pages.' })}</em>
          </>
        }
        subtitle={text({
          it: 'Note dal campo, letture commentate, appunti di software architecture.',
          en: 'Field notes, annotated readings, notes on software architecture.',
        })}
      >
        <Illustration
          svg={night}
          caption={text({ it: 'notte di scrittura', en: 'a night of writing' })}
        />
        {visiblePosts.length === 0 && (
          <p className="lead">
            {text({
              it: 'I primi articoli sono in scrittura.',
              en: 'The first posts are being written.',
            })}
          </p>
        )}
        <div className="blog-grid">
          {visiblePosts.map((post) => (
            <Link className="post-card" key={post.id} to={`/blog/${post.id}`}>
              <Art className="cover" svg={COVERS[post.art]} />
              <span className="meta">
                <span>{formatDay(post.date, lang)}</span>
                <span>{text(post.tag)}</span>
                <span>{post.minutes} min</span>
              </span>
              <h2>{text(post.title)}</h2>
              <p>{text(post.excerpt)}</p>
            </Link>
          ))}
        </div>
      </Page>
      <RandomPostButton />
    </>
  );
}
