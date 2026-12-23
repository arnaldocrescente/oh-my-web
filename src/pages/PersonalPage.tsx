import { useText } from '../preferences/preferences';
import wave from '../ui/art/great-wave.svg?raw';
import { BookShelf } from '../ui/BookShelf';
import { Illustration } from '../ui/Illustration';
import { ListItem } from '../ui/ListItem';
import { Page } from '../ui/Page';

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
        caption={text({ it: 'dopo Hokusai', en: 'after Hokusai' })}
      />
      <h2>{text({ it: 'Libri letti', en: 'Books I have read' })}</h2>
      <BookShelf shelf="personale" />

      <h2>{text({ it: 'Progetti personali', en: 'Personal projects' })}</h2>
      <div className="list">
        <ListItem
          meta="web"
          title="arnaldo.link"
          detail={text({
            it: 'redesign e riscrittura del sito personale',
            en: 'redesign and rewrite of my personal site',
          })}
        />
        <ListItem
          meta={text({ it: 'officina', en: 'workshop' })}
          title={text({
            it: 'Laboratorio legno e ferro',
            en: 'Wood and iron workshop',
          })}
          detail={text({
            it: 'piccoli mobili e oggetti a mano',
            en: 'small furniture and handmade objects',
          })}
        />
        <ListItem
          meta={text({ it: 'musica', en: 'music' })}
          title={text({ it: 'Chitarra', en: 'Guitar' })}
          detail={text({
            it: 'suonata in casa, ascoltata ai concerti',
            en: 'played at home, heard at concerts',
          })}
        />
        <ListItem
          meta="outdoor"
          title="Trekking"
          detail={text({
            it: 'sentieri, per tenersi in forma',
            en: 'trails, to stay fit',
          })}
        />
      </div>
    </Page>
  );
}
