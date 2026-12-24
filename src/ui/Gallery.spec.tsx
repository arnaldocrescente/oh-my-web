import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from '../app/App';
import { PreferencesProvider } from '../preferences/preferences';
import { Gallery } from './Gallery';

beforeEach(() => localStorage.setItem('arnaldo.link:lang', '"it"'));

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
const title = () => screen.getByRole('heading', { level: 1 }).textContent;

describe('Gallery', () => {
  it('shows a single image without controls', () => {
    render(
      <PreferencesProvider>
        <Gallery images={[{ src: '/a.webp', alt: 'A' }]} />
      </PreferencesProvider>,
    );
    expect(screen.getByRole('img', { name: 'A' })).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('puts the title on a labelled image and opens its text on click', async () => {
    render(
      <PreferencesProvider>
        <Gallery
          images={[
            {
              src: '/a.webp',
              alt: 'A',
              label: {
                title: 'Titolo',
                summary: 'S',
                facts: [],
                text: 'Storia',
              },
            },
          ]}
        />
      </PreferencesProvider>,
    );
    const plate = screen.getByRole('button', { name: /Titolo/ });
    expect(screen.getByText('Storia').closest('figcaption')!.hidden).toBe(true);
    await userEvent.click(plate);
    expect(screen.getByText('Storia').closest('figcaption')!.hidden).toBe(
      false,
    );
  });

  it('browses more images with the buttons, then with the keys', async () => {
    open('/progetti/arnaldo-link');
    expect(screen.getByText('1 / 3')).toBeTruthy();
    await userEvent.click(
      screen.getByRole('button', { name: 'Immagine successiva' }),
    );
    expect(screen.getByText('2 / 3')).toBeTruthy();

    fireEvent.keyDown(document.activeElement!, { code: 'ArrowRight' });
    expect(screen.getByText('3 / 3')).toBeTruthy();
    expect(title()).toBe('arnaldo.link');
  });
});

describe('projects', () => {
  it('open like a post, and Escape goes back to the section', async () => {
    open('/personale');
    await userEvent.click(screen.getByRole('link', { name: /Redesign/ }));
    expect(title()).toBe('arnaldo.link');
    fireEvent.keyDown(document.body, { key: 'Escape', code: 'Escape' });
    expect(title()).toBe('Fuori dal lavoro.');
  });

  it('have no link until their text is written', () => {
    open('/personale');
    expect(screen.getByRole('heading', { name: 'Trekking' })).toBeTruthy();
    expect(screen.queryByRole('link', { name: /Trekking/ })).toBeNull();
  });
});
