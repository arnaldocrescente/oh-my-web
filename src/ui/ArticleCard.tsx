import { Link } from 'react-router';

import type { Article } from '../domain/article';
import { useText } from '../preferences/preferences';
import { Art } from './Art';
import { COVERS } from './article-art';

interface Props {
  article: Article;
  meta: readonly string[];
  /** Missing while the article has no page. */
  to?: string;
  heading: 'h2' | 'h3';
}

export function ArticleCard({ article, meta, to, heading: Heading }: Props) {
  const text = useText();
  const cover = article.images?.[0];
  const content = (
    <>
      {cover ? (
        <img className="cover" src={cover.src} alt="" loading="lazy" />
      ) : (
        <Art className="cover" svg={COVERS[article.art]} />
      )}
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
    <Link className="article-card" to={to}>
      {content}
    </Link>
  ) : (
    <div className="article-card">{content}</div>
  );
}
