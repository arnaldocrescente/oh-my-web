import { visiblePostsIn } from '../navigation/visible-posts';
import { useText } from '../preferences/preferences';
import night from '../ui/art/writing-night.svg?raw';
import { Illustration } from '../ui/Illustration';
import { Page } from '../ui/Page';
import { PostCard } from '../ui/PostCard';
import { RandomPostButton } from '../ui/RandomPostButton';

export function BlogPage() {
  const text = useText();
  const posts = visiblePostsIn('blog');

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
        {posts.length === 0 && (
          <p className="lead">
            {text({
              it: 'I primi articoli sono in scrittura.',
              en: 'The first posts are being written.',
            })}
          </p>
        )}
        <div className="article-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} heading="h2" />
          ))}
        </div>
      </Page>
      <RandomPostButton />
    </>
  );
}
