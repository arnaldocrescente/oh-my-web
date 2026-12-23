import { visiblePosts } from '../navigation/visible-posts';
import { usePreferences, useText } from '../preferences/preferences';
import night from '../ui/art/writing-night.svg?raw';
import { ArticleCard } from '../ui/ArticleCard';
import { formatDay } from '../ui/dates';
import { Illustration } from '../ui/Illustration';
import { Page } from '../ui/Page';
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
        <div className="article-grid">
          {visiblePosts.map((post) => (
            <ArticleCard
              key={post.id}
              article={post}
              meta={[
                formatDay(post.date, lang),
                text(post.tag),
                `${post.minutes} min`,
              ]}
              to={`/blog/${post.id}`}
              heading="h2"
            />
          ))}
        </div>
      </Page>
      <RandomPostButton />
    </>
  );
}
