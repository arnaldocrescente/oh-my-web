import { hasCover, type Article } from '../domain/article';
import { localized, type Lang } from '../domain/localized';
import { useText } from '../preferences/preferences';
import { Art } from './Art';
import { HEROES } from './article-art';
import { Gallery } from './Gallery';
import { Page } from './Page';

interface Props {
  article: Article;
  crumbs: readonly string[];
  meta: readonly string[];
  /** Set when the text exists in one language only. */
  lang?: Lang;
}

/** Splits on *emphasis*: odd chunks are the emphasized ones. */
const withEmphasis = (text: string) =>
  text.split('*').map((chunk, i) => (i % 2 ? <em key={i}>{chunk}</em> : chunk));

export function ArticleView({ article, crumbs, meta, lang }: Props) {
  const text = useText();
  return (
    <Page
      name={text(article.title)}
      crumbs={crumbs}
      title={text(article.title)}
      subtitle={text(article.excerpt)}
    >
      {article.images?.length ? (
        <Gallery key={article.id} images={article.images} />
      ) : (
        article.art && (
          <Art className="article-hero" svg={HEROES[article.art]} />
        )
      )}
      <div className="article-meta">
        {meta.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <article
        className={hasCover(article) ? 'article' : 'article text-only'}
        lang={lang}
      >
        {article.body.map((block, index) => (
          <section key={index}>
            {block.heading && <h2>{text(localized(block.heading))}</h2>}
            <p>{withEmphasis(text(localized(block.text)))}</p>
          </section>
        ))}
      </article>
    </Page>
  );
}
