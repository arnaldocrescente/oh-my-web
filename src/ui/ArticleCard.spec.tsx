import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import type { Article } from '../domain/article';
import { PreferencesProvider } from '../preferences/preferences';
import { ArticleCard } from './ArticleCard';
import { ArticleView } from './ArticleView';

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

const same = (text: string) => ({ it: text, en: text });
const article: Article = {
  id: 'a',
  title: same('Titolo'),
  excerpt: same('Sommario'),
  tag: same('Tag'),
  body: [{ text: same('Testo') }],
};
const image = (name: string) => ({ src: `/${name}.webp`, alt: name });

const show = (fields: Partial<Article>) => {
  const shown = { ...article, ...fields };
  const { container } = render(
    <PreferencesProvider>
      <MemoryRouter>
        <ArticleCard article={shown} meta={[]} to="/a" heading="h2" />
        <ArticleView article={shown} crumbs={[]} meta={[]} />
      </MemoryRouter>
    </PreferencesProvider>,
  );
  return (selector: string) => container.querySelector(selector);
};

describe('an article', () => {
  it('with one image shows it in the list and on the page', () => {
    const find = show({ images: [image('a')] });
    expect(find('.article-card img.cover')).toBeTruthy();
    expect(find('.cover-count')).toBeNull();
    expect(find('.gallery.single')).toBeTruthy();
  });

  it('with more images counts them in the list and has a carousel', () => {
    const find = show({ images: [image('a'), image('b')] });
    expect(find('.cover-count')?.textContent).toBe('2 immagini');
    expect(find('[aria-roledescription="carousel"]')).toBeTruthy();
  });

  it('with a drawn cover shows it in both places', () => {
    const find = show({ art: 'wave' });
    expect(find('.article-card .cover svg')).toBeTruthy();
    expect(find('.article-hero svg')).toBeTruthy();
    expect(find('.text-only')).toBeNull();
  });

  it('with no image is text only in both places', () => {
    const find = show({});
    expect(find('.article-card.text-only')).toBeTruthy();
    expect(find('.article.text-only')).toBeTruthy();
    expect(find('.cover, .article-hero, .gallery')).toBeNull();
  });
});
