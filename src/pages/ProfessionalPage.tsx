import { useText } from '../preferences/preferences';
import desk from '../ui/art/starry-desk.svg?raw';
import { BookShelf } from '../ui/BookShelf';
import { Illustration } from '../ui/Illustration';
import { Page } from '../ui/Page';
import { ProjectGrid } from '../ui/ProjectGrid';
import { SectionPosts } from '../ui/SectionPosts';
import { Stack } from '../ui/Stack';

export function ProfessionalPage() {
  const text = useText();
  const name = text({ it: 'professionale', en: 'professional' });

  return (
    <Page
      name={name}
      crumbs={[name]}
      title={
        <>
          {text({ it: 'Dentro il', en: 'Inside' })}{' '}
          <em>{text({ it: 'lavoro.', en: 'work.' })}</em>
        </>
      }
      subtitle={text({
        it: 'Studio, progetti, prossimi passi.',
        en: 'Study, projects, next steps.',
      })}
    >
      <Illustration
        svg={desk}
        caption={text({
          it: 'la scrivania, sotto le stelle',
          en: 'the desk, under the stars',
        })}
      />
      <h2>{text({ it: 'Libri professionali', en: 'Professional books' })}</h2>
      <BookShelf shelf="professionale" />

      <h2>{text({ it: 'Progetti e ruoli', en: 'Projects and roles' })}</h2>
      <ProjectGrid section="professionale" />

      <SectionPosts tag="professional" />

      <h2>Roadmap</h2>
      <blockquote className="pull">
        {text({
          it: 'In corso: AI Engineering. In programma: percorso da Staff Engineer, applied distributed systems, probabilistic algorithms.',
          en: 'In progress: AI Engineering. Planned: the Staff Engineer path, applied distributed systems, probabilistic algorithms.',
        })}
      </blockquote>

      <Stack />
    </Page>
  );
}
