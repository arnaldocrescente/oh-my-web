import type { Localized, Text } from './localized';
import type { MuseumLabel } from './museum-label';

export type CoverArt = 'desk' | 'stars' | 'wave' | 'cypress';

export interface ArticleImage {
  /** A path to a file in `public`, or an https link. */
  src: string;
  /** Describes the picture to those who cannot see it. */
  alt: Text;
  /** The title on the picture, and the text a click opens. */
  label?: MuseumLabel;
  /** A line under a picture without a label, such as a screenshot. */
  caption?: Text;
}

interface Titled {
  heading?: Localized;
}

/**
 * Prose may hold *emphasis*, `code` and [links](https://example.com).
 * A link to a page of the site starts with a slash.
 */
export interface Paragraph extends Titled {
  text: Localized;
}

export interface BulletList extends Titled {
  /** Prose, one entry per item. */
  items: readonly Localized[];
  /** Numbered, for steps that follow one another. */
  ordered?: boolean;
}

export const CODE_LANGUAGES = [
  'bash',
  'c',
  'cpp',
  'csharp',
  'css',
  'diff',
  'dockerfile',
  'go',
  'graphql',
  'html',
  'java',
  'javascript',
  'json',
  'php',
  'python',
  'sql',
  'text',
  'typescript',
  'yaml',
] as const;
export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

export interface CodeSample extends Titled {
  /** Shown as it is, spaces and asterisks included. Same in both languages. */
  code: string;
  language: CodeLanguage;
  /** Prose, such as a file name or what to look at. */
  caption?: Localized;
}

export type ArticleBlock = Paragraph | BulletList | CodeSample;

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
