import { existsSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { POSTS } from './posts';
import { PROJECTS } from './projects';

describe('articles', () => {
  it('have a unique address', () => {
    for (const articles of [PROJECTS, POSTS]) {
      expect(new Set(articles.map((a) => a.id)).size).toBe(articles.length);
    }
  });

  it('have a text to open', () => {
    for (const { id, body } of [...PROJECTS, ...POSTS]) {
      expect(body, id).not.toHaveLength(0);
    }
  });

  it('point to images that exist', () => {
    const own = [...PROJECTS, ...POSTS]
      .flatMap((article) => article.images ?? [])
      .filter(({ src }) => !src.startsWith('https://'));
    for (const { src } of own) {
      expect(existsSync(`public${src}`), src).toBe(true);
    }
  });
});
