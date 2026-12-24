import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { toBook, type BookEntry } from '../domain/books';
import { PreferencesProvider } from '../preferences/preferences';
import { AudiobookBadge, BookFormat } from './BookFormat';

const show = (format?: BookEntry['format']) => {
  const book = toBook({
    id: 'x',
    shelf: 'personale',
    title: 'X',
    author: 'Y',
    format,
  });
  return render(
    <PreferencesProvider>
      <AudiobookBadge book={book} />
      <BookFormat book={book} />
    </PreferencesProvider>,
  ).container;
};

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

describe('book format', () => {
  it('puts headphones on audiobooks', () => {
    const page = show('audiobook');
    expect(page.querySelector('.audiobook-badge')).toBeTruthy();
    expect(screen.getByText('audiolibro')).toBeTruthy();
  });

  it('only names a paper book', () => {
    const page = show('paper');
    expect(page.querySelector('.audiobook-badge')).toBeNull();
    expect(screen.getByText('cartaceo')).toBeTruthy();
  });

  it('claims nothing when the format is not written', () => {
    expect(show().textContent).toBe('');
  });
});
