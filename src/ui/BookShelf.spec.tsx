import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from '../app/App';

beforeEach(() => {
  localStorage.setItem('arnaldo.link:lang', '"it"');
  render(
    <MemoryRouter initialEntries={['/personale']}>
      <App />
    </MemoryRouter>,
  );
});

const openBook = () =>
  document.querySelector('[data-open] a')!.getAttribute('href');
const pictures = () => document.querySelectorAll('.shelf-row img');
const pageTitle = () => screen.getByRole('heading', { level: 1 }).textContent;

describe('BookShelf', () => {
  it('opens one book at a time', async () => {
    expect(openBook()).toBe('/libri/hp');
    await userEvent.click(
      screen.getByRole('button', { name: 'Libro successivo' }),
    );
    expect(openBook()).toBe('/libri/maze');
    expect(document.querySelectorAll('[data-open]')).toHaveLength(1);
  });

  it('requests a cover only when its book is open', async () => {
    expect(pictures()).toHaveLength(1);
    expect(screen.getByRole('status')).toBeTruthy();

    fireEvent.load(pictures()[0]!);
    expect(screen.queryByRole('status')).toBeNull();
    expect(document.querySelector('[data-open] .book-title')).toBeNull();
  });

  it('keeps the drawn cover when the picture fails', () => {
    fireEvent.error(pictures()[0]!);
    expect(pictures()).toHaveLength(0);
    expect(document.querySelector('[data-open] .book-title')).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('puts a bookmark on both sides of the books being read', async () => {
    expect(document.querySelector('.bookmark')).toBeNull();
    await userEvent.click(
      screen.getAllByRole('link', { name: /professionale/ })[0]!,
    );

    const reading = document.querySelectorAll('[data-read="1"]');
    expect(reading).toHaveLength(1);
    expect(reading[0]!.querySelector('.spine .bookmark')).toBeTruthy();
    expect(reading[0]!.querySelector('.face .bookmark')!.textContent).toBe(
      'sto leggendo',
    );
  });

  it('puts a dot on both sides of the books to read', async () => {
    expect(document.querySelector('.to-read-dot')).toBeNull();
    await userEvent.click(
      screen.getAllByRole('link', { name: /professionale/ })[0]!,
    );

    const toRead = document.querySelectorAll('[data-read="2"]');
    expect(toRead).toHaveLength(1);
    expect(toRead[0]!.querySelector('.spine .to-read-dot')).toBeTruthy();
    expect(toRead[0]!.querySelector('.face .to-read-dot')).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /Staff.*lo leggerò/ }),
    ).toBeTruthy();
  });

  it('takes the keys once focused, and gives them back with Escape', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Oceano mare' }));
    expect(openBook()).toBe('/libri/oceano');

    fireEvent.keyDown(document.activeElement!, { code: 'ArrowRight' });
    expect(openBook()).toBe('/libri/novecento');
    expect(pageTitle()).toBe('Fuori dal lavoro.');

    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    fireEvent.keyDown(document.activeElement!, { code: 'ArrowRight' });
    expect(pageTitle()).toBe('Dentro il lavoro.');
  });
});
