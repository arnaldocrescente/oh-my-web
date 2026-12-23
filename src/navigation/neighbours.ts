import { BOOKS } from '../content/library';
import type { Localized } from '../domain/localized';
import { SECTIONS } from '../domain/sections';
import { visiblePosts } from './visible-posts';

export interface Stop {
  path: string;
  label: Localized;
}

export interface Neighbours {
  previous?: Stop;
  next?: Stop;
  /** Set on detail pages: the section they belong to. */
  parent?: Stop;
}

/** GitHub Pages serves /cv as /cv/. */
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';

const sectionStops: Stop[] = SECTIONS.map(({ path, label }) => ({
  path,
  label,
}));

const stopAt = (path: string) => sectionStops.find((s) => s.path === path);

const around = (stops: Stop[], path: string, parent?: Stop): Neighbours => {
  const index = stops.findIndex((s) => s.path === path);
  if (index < 0) return { parent };
  return { previous: stops[index - 1], next: stops[index + 1], parent };
};

/** What sits left and right of a page: sections, or siblings of a detail. */
export function neighboursOf(rawPath: string): Neighbours {
  const path = normalizePath(rawPath);

  if (path.startsWith('/libri/')) {
    const book = BOOKS.find((b) => path === `/libri/${b.id}`);
    if (!book) return {};
    const shelf = BOOKS.filter((b) => b.shelf === book.shelf);
    const stops = shelf.map((b) => ({
      path: `/libri/${b.id}`,
      label: b.title,
    }));
    return around(stops, path, stopAt(`/${book.shelf}`));
  }
  if (path.startsWith('/blog/')) {
    const stops = visiblePosts.map((p) => ({
      path: `/blog/${p.id}`,
      label: p.title,
    }));
    return around(stops, path, stopAt('/blog'));
  }
  return around(sectionStops, path);
}
