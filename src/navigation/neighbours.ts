import { BOOKS } from '../content/books';
import { PROJECTS } from '../content/projects';
import type { Localized } from '../domain/localized';
import { homeOf } from '../domain/posts';
import { hasPage } from '../domain/projects';
import { SECTIONS } from '../domain/sections';
import { visiblePosts, visiblePostsIn } from './visible-posts';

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
  if (path.startsWith('/progetti/')) {
    const readable = PROJECTS.filter(hasPage);
    const project = readable.find((p) => path === `/progetti/${p.id}`);
    if (!project) return {};
    const stops = readable
      .filter((p) => p.section === project.section)
      .map((p) => ({ path: `/progetti/${p.id}`, label: p.title }));
    return around(stops, path, stopAt(`/${project.section}`));
  }
  if (path.startsWith('/blog/')) {
    const post = visiblePosts.find((p) => path === `/blog/${p.id}`);
    if (!post) return { parent: stopAt('/blog') };
    const home = homeOf(post);
    const stops = visiblePostsIn(home.tag).map((p) => ({
      path: `/blog/${p.id}`,
      label: p.title,
    }));
    return around(stops, path, stopAt(`/${home.section}`));
  }
  return around(sectionStops, path);
}
