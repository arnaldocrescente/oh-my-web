import { useParams } from 'react-router';

import { PROJECTS } from '../content/projects';
import { hasPage } from '../domain/projects';
import { SECTIONS } from '../domain/sections';
import { useText } from '../preferences/preferences';
import { ArticleView } from '../ui/ArticleView';
import { NotFoundPage } from './NotFoundPage';

export function ProjectPage() {
  const { id } = useParams();
  const text = useText();
  const project = PROJECTS.find((p) => p.id === id && hasPage(p));
  if (!project) return <NotFoundPage />;
  const section = SECTIONS.find((s) => s.id === project.section)!;

  return (
    <ArticleView
      article={project}
      crumbs={[text(section.label), text({ it: 'progetti', en: 'projects' })]}
      meta={[text(project.tag)]}
    />
  );
}
