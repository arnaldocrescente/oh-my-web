import { useText } from '../preferences/preferences';
import desk from '../ui/art/starry-desk.svg?raw';
import { BookShelf } from '../ui/BookShelf';
import { Illustration } from '../ui/Illustration';
import { ListItem } from '../ui/ListItem';
import { Page } from '../ui/Page';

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
          it: 'la scrivania, sotto la notte stellata',
          en: 'the desk, under the starry night',
        })}
      />
      <h2>{text({ it: 'Libri professionali', en: 'Professional books' })}</h2>
      <BookShelf shelf="professionale" />

      <h2>{text({ it: 'Progetti e ruoli', en: 'Projects and roles' })}</h2>
      <div className="list">
        <ListItem
          to="/cv"
          meta={text({ it: 'dal 2024', en: 'since 2024' })}
          title="Solution Architecture"
          detail={text({
            it: 'piattaforme distribuite, ownership end-to-end, mentoring',
            en: 'distributed platforms, end-to-end ownership, mentoring',
          })}
        />
        <ListItem
          meta="framework"
          title={text({
            it: 'Design system interno',
            en: 'Internal design system',
          })}
          detail={text({
            it: 'componenti, token, developer experience',
            en: 'components, tokens, developer experience',
          })}
        />
        <ListItem
          meta="talk"
          title="DevOps & team culture"
          detail={text({
            it: 'interventi su pratiche di ingegneria scalabili',
            en: 'talks on engineering practices that scale',
          })}
        />
        <ListItem
          meta="open source"
          title="Utility & side tools"
          detail="CLI, edge runtime, TypeScript"
        />
      </div>

      <h2>Roadmap</h2>
      <blockquote className="pull">
        {text({
          it: 'In corso: AI Engineering. In programma: percorso da Staff Engineer, sistemi distribuiti applicati, algoritmi probabilistici.',
          en: 'In progress: AI Engineering. Planned: the Staff Engineer path, applied distributed systems, probabilistic algorithms.',
        })}
      </blockquote>
    </Page>
  );
}
