import { PROJECTS } from '../content/projects';
import type { PostTag } from '../domain/posts';
import { hasPage, type ProjectSection } from '../domain/projects';
import { visiblePostsIn } from '../navigation/visible-posts';
import { useText } from '../preferences/preferences';
import { ArticleCard } from './ArticleCard';
import { PostCard } from './PostCard';

const TAG_OF: Record<ProjectSection, PostTag> = {
  personale: 'personal',
  professionale: 'professional',
};

/** The projects of a section, then the posts tagged for it, in one grid. */
export function SectionArticles({ section }: { section: ProjectSection }) {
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
      {visiblePostsIn(TAG_OF[section]).map((post) => (
        <PostCard key={post.id} post={post} heading="h3" />
      ))}
    </div>
  );
}
