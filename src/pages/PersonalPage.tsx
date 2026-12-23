import wave from '../assets/great-wave.png';
import { GREAT_WAVE } from '../content/great-wave';
import { useText } from '../preferences/preferences';
import { BookShelf } from '../ui/BookShelf';
import { MuseumPiece } from '../ui/MuseumPiece';
import { Page } from '../ui/Page';
import { SectionArticles } from '../ui/SectionArticles';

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
      <MuseumPiece
        src={wave}
        width={1536}
        height={768}
        alt={{
          it: 'La grande onda di Hokusai in pixel art: l’onda, le barche e il Fuji',
          en: 'Hokusai’s Great Wave in pixel art: the wave, the boats and Mount Fuji',
        }}
        label={GREAT_WAVE}
      />
      <h2>{text({ it: 'La mia libreria', en: 'My library' })}</h2>
      <BookShelf shelf="personale" />

      <h2>{text({ it: 'Progetti e articoli', en: 'Projects and posts' })}</h2>
      <SectionArticles section="personale" />
    </Page>
  );
}
