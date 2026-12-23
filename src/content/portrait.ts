import type { MuseumLabel } from '../domain/museum-label';

export const PORTRAIT: MuseumLabel = {
  title: { it: 'Ritratto di Arnaldo', en: 'Portrait of Arnaldo' },
  summary: { it: 'Low-poly su fondo ocra', en: 'Low-poly on ochre' },
  facts: [{ it: 'Ritratto low-poly, studio', en: 'Low-poly portrait, study' }],
  text: {
    it: 'Da lontano è un volto, da vicino sono triangoli.',
    en: 'From afar it is a face, up close it is triangles.',
  },
  version: {
    it: 'Ispirato all’arte, con un tocco di digitale.',
    en: 'Inspired by art, with a digital touch.',
  },
};
