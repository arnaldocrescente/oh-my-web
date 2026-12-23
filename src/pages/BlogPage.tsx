import meltingTime from '../assets/melting-time.webp';
import { MELTING_TIME } from '../content/melting-time';
import { visiblePostsIn } from '../navigation/visible-posts';
import { useText } from '../preferences/preferences';
import { MuseumPiece } from '../ui/MuseumPiece';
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
        <MuseumPiece
          src={meltingTime}
          width={1600}
          height={900}
          alt={{
            it: 'Una scrivania con tastiera e mouse molli che colano dal bordo, un monitor intatto con quattro AI agents, due orologi molli e una persona molle abbandonata sulla sedia, davanti a un mare calmo',
            en: 'A desk with a limp keyboard and mouse dripping off its edge, an intact monitor with four AI agents, two limp clocks and a limp person slumped over the chair, by a calm sea',
          }}
          label={MELTING_TIME}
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
