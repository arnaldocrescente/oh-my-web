import type { Article } from './article';
import type { SectionId } from './sections';

export type ProjectSection = Extract<SectionId, 'personale' | 'professionale'>;

/** A personal project, or a project or role at work. */
export interface Project extends Article {
  section: ProjectSection;
}
