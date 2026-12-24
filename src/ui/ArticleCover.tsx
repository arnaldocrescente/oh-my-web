import type { Article } from '../domain/article';
import { useText } from '../preferences/preferences';
import { Art } from './Art';
import { COVERS } from './article-art';

/** The first image, else the drawn cover, else nothing. */
export function ArticleCover({ article }: { article: Article }) {
  const text = useText();
  const { images = [], art } = article;
  const [first] = images;
  if (!first) return art ? <Art className="cover" svg={COVERS[art]} /> : null;

  const picture = (
    <img className="cover" src={first.src} alt="" loading="lazy" />
  );
  if (images.length === 1) return picture;
  return (
    <span className="cover-stack">
      {picture}
      <span className="cover-count">
        {images.length} {text({ it: 'immagini', en: 'images' })}
      </span>
    </span>
  );
}
