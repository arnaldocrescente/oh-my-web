import type { Article } from './article';
import type { SectionId } from './sections';

export type ProjectSection = Extract<SectionId, 'personale' | 'professionale'>;

/** A personal project, or a project or role at work. */
export interface Project extends Article {
  section: ProjectSection;
}

/** Without a text there is nothing to open: only the card is shown. */
export const hasPage = (project: Project) => project.body.length > 0;
