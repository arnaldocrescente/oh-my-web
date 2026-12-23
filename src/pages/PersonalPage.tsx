import { useText } from '../preferences/preferences';
import wave from '../ui/art/great-wave.svg?raw';
import { BookShelf } from '../ui/BookShelf';
import { Illustration } from '../ui/Illustration';
import { Page } from '../ui/Page';
import { ProjectGrid } from '../ui/ProjectGrid';
import { SectionPosts } from '../ui/SectionPosts';

export function PersonalPage() {
  const text = useText();
  const name = text({ it: 'personale', en: 'personal' });

  return (
    <Page
      name={name}
      crumbs={[name]}
      title={
        <>
          {text({ it: 'Fuori dal', en: 'Outside' })}{' '}
          <em>{text({ it: 'lavoro.', en: 'work.' })}</em>
        </>
      }
      subtitle={text({
        it: 'Libri che tengo sul comodino, progetti che faccio con le mani, musica che ascolto forte.',
        en: 'Books on my bedside table, projects I make by hand, music I play loud.',
      })}
    >
      <Illustration
        svg={wave}
        caption={text({
          it: 'l’onda e il monte',
          en: 'the wave and the mountain',
        })}
      />
      <h2>{text({ it: 'La mia libreria', en: 'My library' })}</h2>
      <BookShelf shelf="personale" />

      <h2>{text({ it: 'Progetti personali', en: 'Personal projects' })}</h2>
      <ProjectGrid section="personale" />

      <SectionPosts tag="personal" />
    </Page>
  );
}
