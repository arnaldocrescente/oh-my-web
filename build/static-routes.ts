import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { Plugin } from 'vite';

import { BOOKS } from '../src/content/books';
import { POSTS } from '../src/content/posts';
import { PROJECTS } from '../src/content/projects';
import { hasPage } from '../src/domain/projects';
import { SECTIONS } from '../src/domain/sections';

interface Page {
  path: string;
  title: string;
}

const SITE = 'arnaldo.link';

const pages = (): Page[] => [
  ...SECTIONS.filter((s) => s.path !== '/').map((s) => ({
    path: s.path,
    title: s.label.it,
  })),
  ...BOOKS.map((b) => ({ path: `/libri/${b.id}`, title: b.title.it })),
  ...PROJECTS.filter(hasPage).map((p) => ({
    path: `/progetti/${p.id}`,
    title: p.title.it,
  })),
  ...POSTS.filter((p) => !p.draft).map((p) => ({
    path: `/blog/${p.id}`,
    title: p.title.it,
  })),
];

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/**
 * GitHub Pages has no rewrite rules. Emitting one HTML file per known route
 * makes deep links answer 200; 404.html lets the app render its own not-found.
 */
export function staticRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    async closeBundle() {
      const shell = await readFile(join(outDir, 'index.html'), 'utf8');
      await writeFile(join(outDir, '404.html'), shell);
      for (const { path, title } of pages()) {
        const dir = join(outDir, path);
        const heading = `<title>${escapeHtml(title)} · ${SITE}</title>`;
        await mkdir(dir, { recursive: true });
        await writeFile(
          join(dir, 'index.html'),
          shell.replace(/<title>.*<\/title>/, () => heading),
        );
      }
    },
  };
}
