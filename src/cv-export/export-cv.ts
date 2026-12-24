import { CV } from '../content/cv';
import type { Contacts } from '../domain/contacts';
import type { Lang } from '../domain/localized';
import { saveFile } from './save-file';

/** Runs entirely in the browser: contacts never leave the page. */
export async function exportCv(langs: readonly Lang[], contacts: Contacts) {
  const { renderCv } = await import('./render-cv');
  const files = await Promise.all(
    langs.map(async (lang) => ({
      blob: await renderCv(CV, lang, contacts),
      name: `CV-Arnaldo-Crescente-${lang.toUpperCase()}.pdf`,
    })),
  );
  for (const { blob, name } of files) await saveFile(blob, name);
}
