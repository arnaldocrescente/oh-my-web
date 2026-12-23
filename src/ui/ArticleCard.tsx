import { Link } from 'react-router';

import { hasCover, type Article } from '../domain/article';
import { useText } from '../preferences/preferences';
import { ArticleCover } from './ArticleCover';

interface Props {
  article: Article;
  meta: readonly string[];
  /** Missing while the article has no page. */
  to?: string;
  heading: 'h2' | 'h3';
}

export function ArticleCard({ article, meta, to, heading: Heading }: Props) {
  const text = useText();
  const className = hasCover(article)
    ? 'article-card'
    : 'article-card text-only';
  const content = (
    <>
      <ArticleCover article={article} />
      <span className="meta">
        {meta.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </span>
      <Heading>{text(article.title)}</Heading>
      <p>{text(article.excerpt)}</p>
    </>
  );
  return to ? (
    <Link className={className} to={to}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}
