import { hasCover, type Article } from '../domain/article';
import { useText } from '../preferences/preferences';
import { Art } from './Art';
import { ArticleBody } from './ArticleBody';
import { HEROES } from './article-art';
import { Gallery } from './Gallery';
import { Page } from './Page';

interface Props {
  article: Article;
  crumbs: readonly string[];
  meta: readonly string[];
}

export function ArticleView({ article, crumbs, meta }: Props) {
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
      <article className={hasCover(article) ? 'article' : 'article text-only'}>
        <ArticleBody blocks={article.body} />
      </article>
    </Page>
  );
}
