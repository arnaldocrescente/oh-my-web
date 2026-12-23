import { describe, expect, it } from 'vitest';

import { isCrowded, sizeOf } from './book-size';

const thickness = (pages?: number) => sizeOf({ id: 'x', pages }).thickness;

describe('sizeOf', () => {
  it('makes longer books thicker', () => {
    expect(thickness(158)).toBeLessThan(thickness(431));
    expect(thickness(431)).toBeLessThan(thickness(624));
  });

  it('stays readable at the extremes', () => {
    expect(thickness(10)).toBe(30);
    expect(thickness(3000)).toBe(78);
  });

  it('makes audiobooks square, like their covers', () => {
    const { width, height } = sizeOf({ id: 'x', format: 'audiobook' });
    expect(width).toBe(height);
    expect(sizeOf({ id: 'x', format: 'paper' }).width).toBeLessThan(height);
  });

  it('gives a typical thickness when the pages are unknown', () => {
    expect(thickness()).toBe(thickness(300));
  });
});

describe('isCrowded', () => {
  it('tells when a long title does not fit on a thin spine', () => {
    const title = 'Information Security of Intelligent Vehicles Communication';
    expect(isCrowded(title, 40)).toBe(true);
    expect(isCrowded(title, 80)).toBe(false);
    expect(isCrowded('Clean Code', 30)).toBe(false);
  });
});
