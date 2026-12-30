import { describe, expect, it } from 'vitest';

import { neighboursOf } from './neighbours';

const paths = (path: string) => {
  const { previous, next, parent } = neighboursOf(path);
  return [previous?.path, parent?.path, next?.path];
};

describe('neighboursOf', () => {
  it('walks the sections in menu order, without wrapping', () => {
    expect(paths('/')).toEqual([undefined, undefined, '/personale']);
    expect(paths('/cv')).toEqual(['/professionale', undefined, '/blog']);
    expect(paths('/about')).toEqual(['/blog', undefined, undefined]);
  });

  it('accepts the trailing slash added by GitHub Pages', () => {
    expect(paths('/cv/')).toEqual(paths('/cv'));
  });

  it('goes back from the privacy page to about', () => {
    expect(paths('/privacy')).toEqual([undefined, '/about', undefined]);
  });

  it('stays on the shelf when browsing books', () => {
    expect(paths('/libri/hp2')).toEqual([
      '/libri/hp1',
      '/personale',
      '/libri/hp3',
    ]);
    expect(paths('/libri/aieng')).toEqual([
      undefined,
      '/professionale',
      '/libri/staff',
    ]);
  });

  it('goes back from a project to its section', () => {
    const parentOf = (id: string) => paths(`/progetti/${id}`)[1];
    expect(parentOf('arnaldo-link')).toBe('/professionale');
    expect(parentOf('solution-architecture')).toBe('/professionale');
  });

  it('goes back from a post to the blog when the blog lists it', () => {
    expect(paths('/blog/fretboard-sistema-operativo')[1]).toBe('/blog');
  });

  it('knows nothing about unknown pages', () => {
    expect(paths('/nope')).toEqual([undefined, undefined, undefined]);
  });
});
