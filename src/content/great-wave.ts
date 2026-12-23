import type { MuseumLabel } from '../domain/museum-label';

/** Source: metmuseum.org/art/collection/search/45434, public domain. */
export const GREAT_WAVE: MuseumLabel = {
  artist: 'Katsushika Hokusai',
  life: '1760–1849',
  title: {
    it: 'La grande onda di Kanagawa',
    en: 'Under the Wave off Kanagawa',
  },
  year: { it: '1830–32 circa', en: 'ca. 1830–32' },
  summary: { it: 'Hokusai, in pixel art', en: 'Hokusai, in pixel art' },
  facts: [
    {
      it: 'Dalla serie Trentasei vedute del Monte Fuji',
      en: 'From the series Thirty-six Views of Mount Fuji',
    },
    {
      it: 'Xilografia, inchiostro e colori su carta, 25,7 × 37,9 cm',
      en: 'Woodblock print, ink and color on paper, 25.7 × 37.9 cm',
    },
    'The Metropolitan Museum of Art, New York, JP1847',
  ],
  text: {
    it: 'Un’onda sta per chiudersi sulle barche e i rematori si piegano per attraversarla. In fondo, piccolo e immobile, c’è il Fuji: la montagna più alta del Giappone sembra solo un’altra cresta.',
    en: 'A wave is about to close over the boats, and the rowers bend low to get through it. Far behind, small and still, is Mount Fuji: the highest mountain in Japan looks like just another crest.',
  },
  version: {
    it: 'Versione in pixel art: 256 × 128 pixel, 13 colori.',
    en: 'Pixel art version: 256 × 128 pixels, 13 colors.',
  },
};
