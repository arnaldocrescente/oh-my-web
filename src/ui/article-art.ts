import type { CoverArt } from '../domain/article';
import coverCypress from './art/cover-cypress.svg?raw';
import coverDesk from './art/cover-desk.svg?raw';
import coverStars from './art/cover-stars.svg?raw';
import coverWave from './art/cover-wave.svg?raw';
import heroCypress from './art/hero-cypress.svg?raw';
import heroDesk from './art/hero-desk.svg?raw';
import heroStars from './art/hero-stars.svg?raw';
import heroWave from './art/hero-wave.svg?raw';

export const COVERS: Record<CoverArt, string> = {
  desk: coverDesk,
  stars: coverStars,
  wave: coverWave,
  cypress: coverCypress,
};

export const HEROES: Record<CoverArt, string> = {
  desk: heroDesk,
  stars: heroStars,
  wave: heroWave,
  cypress: heroCypress,
};
