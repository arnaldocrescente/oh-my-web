import type { Localized, Text } from './localized';

export type CoverArt = 'desk' | 'stars' | 'wave' | 'cypress';

export interface ArticleImage {
  /** A path to a file in `public`, or an https link. */
  src: string;
  /** Describes the picture to those who cannot see it. */
  alt: Text;
  caption?: Text;
}

export interface ArticleBlock {
  heading?: Text;
  /** *Asterisks* mark emphasis. */
  text: Text;
}

/** What blog posts, projects and roles have in common. */
export interface Article {
  /** Used in the page address. */
  id: string;
  title: Localized;
  excerpt: Localized;
  tag: Localized;
  /** Drawn cover, for articles without images. Without either, text only. */
  art?: CoverArt;
  /** One is shown as a picture, more as a carousel. The first is the cover. */
  images?: readonly ArticleImage[];
  body: readonly ArticleBlock[];
}

export const hasCover = ({ images, art }: Article) =>
  Boolean(images?.length || art);
