import desk from '../assets/desk.webp';
import { DESK } from '../content/desk';
import { useText } from '../preferences/preferences';
import { BookShelf } from '../ui/BookShelf';
import { MuseumPiece } from '../ui/MuseumPiece';
import { Page } from '../ui/Page';
import { SectionArticles } from '../ui/SectionArticles';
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
      <MuseumPiece
        src={desk}
        width={1024}
        height={576}
        alt={{
          it: 'Uno sviluppatore di spalle alla scrivania, davanti al codice, sotto un cielo stellato pieno di vortici',
          en: 'A developer seen from behind at the desk, in front of the code, under a starry sky full of swirls',
        }}
        label={DESK}
      />
      <h2>{text({ it: 'Libri professionali', en: 'Professional books' })}</h2>
      <BookShelf shelf="professionale" />

      <h2>
        {text({
          it: 'Progetti, ruoli e articoli',
          en: 'Projects, roles and posts',
        })}
      </h2>
      <SectionArticles section="professionale" />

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
