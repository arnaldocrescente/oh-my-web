import { PROJECTS } from '../content/projects';
import { hasPage, type ProjectSection } from '../domain/projects';
import { useText } from '../preferences/preferences';
import { ArticleCard } from './ArticleCard';

export function ProjectGrid({ section }: { section: ProjectSection }) {
  const text = useText();
  return (
    <div className="article-grid">
      {PROJECTS.filter((p) => p.section === section).map((project) => (
        <ArticleCard
          key={project.id}
          article={project}
          meta={[text(project.tag)]}
          to={hasPage(project) ? `/progetti/${project.id}` : undefined}
          heading="h3"
        />
      ))}
    </div>
  );
}
