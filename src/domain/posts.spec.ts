import { describe, expect, it } from 'vitest';

import { homeOf, isListedIn, type PostTag } from './posts';

const listedIn = (tags?: PostTag[]) =>
  (['blog', 'personal', 'professional'] as const).filter((tag) =>
    isListedIn({ tags }, tag),
  );

describe('post tags', () => {
  it('lists a post without tags in the blog only', () => {
    expect(listedIn()).toEqual(['blog']);
    expect(listedIn([])).toEqual(['blog']);
  });

  it('lists a post in every section it is tagged with', () => {
    expect(listedIn(['blog', 'personal'])).toEqual(['blog', 'personal']);
    expect(listedIn(['professional', 'personal', 'blog'])).toHaveLength(3);
  });

  it('keeps a post out of the blog when the blog tag is missing', () => {
    expect(listedIn(['personal'])).toEqual(['personal']);
  });

  it('goes back to the blog, or to the first section listing the post', () => {
    expect(homeOf({}).section).toBe('blog');
    expect(homeOf({ tags: ['personal', 'blog'] }).section).toBe('blog');
    expect(homeOf({ tags: ['personal'] }).section).toBe('personale');
    expect(homeOf({ tags: ['professional'] }).section).toBe('professionale');
  });
});
