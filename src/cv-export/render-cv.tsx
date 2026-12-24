import { Font, pdf } from '@react-pdf/renderer';
import regular from '@fontsource/fraunces/files/fraunces-latin-400-normal.woff?url';
import semibold from '@fontsource/fraunces/files/fraunces-latin-600-normal.woff?url';
import italic from '@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff?url';

import type { Contacts } from '../domain/contacts';
import type { Cv } from '../domain/cv';
import type { Lang } from '../domain/localized';
import { CvDocument } from './CvDocument';

Font.register({
  family: 'Fraunces',
  fonts: [
    { src: regular, fontWeight: 400 },
    { src: semibold, fontWeight: 600 },
  ],
});
Font.register({ family: 'Instrument Serif', src: italic, fontStyle: 'italic' });
// Hyphenated words break copy-paste and applicant tracking systems.
Font.registerHyphenationCallback((word) => [word]);

export const renderCv = (cv: Cv, lang: Lang, contacts: Contacts) =>
  pdf(<CvDocument cv={cv} lang={lang} contacts={contacts} />).toBlob();
