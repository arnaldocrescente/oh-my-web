// Fetches title, authors and cover id of every ISBN in the reading list from
// Open Library. Known ISBNs are skipped: pass --all to fetch them again.
import { readFile, writeFile } from 'node:fs/promises';

import { format } from 'prettier';
import { runnerImport } from 'vite';

const OUTPUT = new URL('../src/content/books.generated.json', import.meta.url);
const API = 'https://openlibrary.org';
const PAUSE_MS = 1100; // Open Library allows one anonymous request per second.
const ATTEMPTS = 4;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Returns null when Open Library does not have the resource. */
async function get(path) {
  for (let attempt = 1; ; attempt++) {
    await wait(PAUSE_MS * attempt);
    try {
      const response = await fetch(API + path, {
        headers: { 'User-Agent': 'personal-reading-list-sync' },
        signal: AbortSignal.timeout(15_000),
      });
      if (response.status === 404) return null;
      if (response.ok) return await response.json();
      throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      if (attempt === ATTEMPTS) {
        throw new Error(`${path}: ${error.message}`, { cause: error });
      }
    }
  }
}

async function authorsOf(edition) {
  let keys = edition.authors?.map((author) => author.key) ?? [];
  if (!keys.length && edition.works?.length) {
    const work = await get(`${edition.works[0].key}.json`);
    keys = work?.authors?.map((item) => item.author.key) ?? [];
  }
  const authors = [];
  for (const key of keys) {
    const author = await get(`${key}.json`);
    if (author?.name) authors.push(author.name);
  }
  return authors;
}

async function fetchRecord(isbn) {
  const edition = await get(`/isbn/${isbn}.json`);
  if (!edition) return null;
  return {
    title: edition.title,
    authors: await authorsOf(edition),
    // Removed covers are listed as -1.
    coverId: edition.covers?.find((id) => id > 0) ?? null,
  };
}

const { module } = await runnerImport('./src/content/books.ts');
const known = process.argv.includes('--all')
  ? {}
  : JSON.parse(await readFile(OUTPUT, 'utf8'));

const records = {};
const failed = [];
for (const { isbn } of module.BOOK_ENTRIES) {
  if (!isbn) continue;
  // One failure must not throw away the books already fetched.
  const record =
    known[isbn] ??
    (await fetchRecord(isbn).catch((error) => {
      console.error(error.message);
      return null;
    }));
  if (!record) {
    failed.push(isbn);
    continue;
  }
  records[isbn] = record;
  const notes = [
    !record.authors.length && 'no author: add it by hand',
    !record.coverId && 'no cover: the drawn one is used',
  ].filter(Boolean);
  console.log(`${isbn}  ${record.title}`, notes.length ? `(${notes})` : '');
}

await writeFile(
  OUTPUT,
  await format(JSON.stringify(records), { parser: 'json' }),
);
if (failed.length) {
  console.error(`Not found or not reachable: ${failed.join(', ')}`);
  process.exitCode = 1;
}
