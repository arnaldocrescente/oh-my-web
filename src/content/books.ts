import type { Book } from '../domain/books';
import { same } from '../domain/localized';

export const BOOKS: readonly Book[] = [
  {
    id: 'hp',
    shelf: 'personale',
    title: same('Harry Potter'),
    author: same('J. K. Rowling'),
    cover: '#7a3a3a',
    tag: same('saga'),
    note: {
      it: 'Riletta più volte. Cresci con i personaggi, e ogni rilettura rivela qualcosa di diverso.',
      en: 'Reread many times. You grow up with the characters, and every reread reveals something different.',
    },
    review: {
      it: 'Più di una saga fantasy: una scuola di etica per ragazzini. Tornano con me ogni volta che parlo di team, di paura e di scelte.',
      en: 'More than a fantasy saga: a school of ethics for kids. They come back to me whenever I talk about teams, fear and choices.',
    },
  },
  {
    id: 'maze',
    shelf: 'personale',
    title: same('The Maze Runner'),
    author: same('James Dashner'),
    cover: '#4a5a3a',
    tag: { it: 'trilogia', en: 'trilogy' },
    note: {
      it: 'Distopia adolescenziale, ritmo serrato.',
      en: 'Teenage dystopia, relentless pace.',
    },
    review: {
      it: 'Mi è piaciuto il ritmo da puzzle che si scioglie. Il finale meno, ma il viaggio vale.',
      en: 'I liked the puzzle-like pace that slowly unravels. The ending less so, but the journey is worth it.',
    },
  },
  {
    id: 'oceano',
    shelf: 'personale',
    title: { it: 'Oceano mare', en: 'Ocean Sea' },
    author: same('Alessandro Baricco'),
    cover: '#2c6b8f',
    tag: { it: 'romanzo', en: 'novel' },
    note: {
      it: 'La scrittura di Baricco al suo meglio.',
      en: 'Baricco’s writing at its best.',
    },
    review: {
      it: 'Capitoli che sembrano onde. Lo riapro a caso e funziona sempre.',
      en: 'Chapters that feel like waves. I open it at random and it always works.',
    },
  },
  {
    id: 'novecento',
    shelf: 'personale',
    title: same('Novecento'),
    author: same('Alessandro Baricco'),
    cover: '#1f3a5a',
    tag: { it: 'monologo', en: 'monologue' },
    note: {
      it: 'Si legge in un’ora, resta dentro per anni.',
      en: 'You read it in an hour, it stays with you for years.',
    },
    review: {
      it: 'Il limite è una scelta, non una condanna. Lo penso spesso.',
      en: 'A limit is a choice, not a sentence. I think about it often.',
    },
  },
  {
    id: 'gwyn',
    shelf: 'personale',
    title: same('Mr Gwyn'),
    author: same('Alessandro Baricco'),
    cover: '#a84a2f',
    tag: { it: 'romanzo', en: 'novel' },
    note: {
      it: 'Sull’arte dello sparire e tornare diversi.',
      en: 'On the art of disappearing and coming back different.',
    },
    review: {
      it: 'Una specie di manuale poetico per chi si fa domande sul mestiere.',
      en: 'A sort of poetic handbook for anyone questioning their craft.',
    },
  },
  {
    id: 'nebbia',
    shelf: 'personale',
    title: { it: 'Il principe della nebbia', en: 'The Prince of Mist' },
    author: same('Carlos Ruiz Zafón'),
    cover: '#3a2b19',
    tag: { it: 'gotico', en: 'gothic' },
    note: { it: 'Atmosfera prima della trama.', en: 'Atmosphere before plot.' },
    review: {
      it: 'Romanzo d’iniziazione gotico. Funziona bene da rileggere d’estate.',
      en: 'A gothic coming-of-age novel. A good one to reread in summer.',
    },
  },
  {
    id: 'autostop',
    shelf: 'personale',
    title: {
      it: 'Guida galattica per autostoppisti',
      en: 'The Hitchhiker’s Guide to the Galaxy',
    },
    author: same('Douglas Adams'),
    cover: '#c79428',
    tag: same('sci-fi'),
    note: same('42.'),
    review: {
      it: 'Comicità intelligente che invecchia bene. Una palestra di pensiero laterale.',
      en: 'Intelligent comedy that ages well. A gym for lateral thinking.',
    },
  },
  {
    id: 'ristorante',
    shelf: 'personale',
    title: {
      it: 'Ristorante al termine dell’universo',
      en: 'The Restaurant at the End of the Universe',
    },
    author: same('Douglas Adams'),
    cover: '#9a6a1a',
    tag: same('sci-fi'),
    note: {
      it: 'Seguito all’altezza.',
      en: 'A sequel that lives up to the first.',
    },
    review: {
      it: 'Forse ancora più sciolto del primo. Adams quando trova il ritmo non sbaglia un colpo.',
      en: 'Perhaps even looser than the first. When Adams finds his rhythm he never misses.',
    },
  },
  {
    id: 'witcher',
    shelf: 'personale',
    title: same('The Witcher — saga'),
    author: same('Andrzej Sapkowski'),
    cover: '#1a3a2a',
    tag: { it: 'saga fantasy', en: 'fantasy saga' },
    note: {
      it: 'Geralt di Rivia: morale grigia, dialoghi taglienti.',
      en: 'Geralt of Rivia: grey morals, sharp dialogue.',
    },
    review: {
      it: 'Fantasy slavo, scuro, politico. La traduzione italiana regge sorprendentemente bene.',
      en: 'Slavic fantasy, dark and political. The Italian translation holds up surprisingly well.',
    },
  },
  {
    id: 'isola',
    shelf: 'personale',
    title: { it: 'L’isola del tesoro', en: 'Treasure Island' },
    author: same('R. L. Stevenson'),
    cover: '#6a4a1a',
    tag: { it: 'avventura', en: 'adventure' },
    note: {
      it: 'Il classico che funziona ancora.',
      en: 'The classic that still works.',
    },
    review: {
      it: 'Long John Silver è uno dei personaggi meglio costruiti della letteratura inglese del ’800.',
      en: 'Long John Silver is one of the best-built characters in 19th-century English literature.',
    },
  },
  {
    id: 'silver',
    shelf: 'personale',
    title: { it: 'La vera storia di Long John Silver', en: 'Long John Silver' },
    author: same('Björn Larsson'),
    cover: '#3a2010',
    tag: { it: 'avventura', en: 'adventure' },
    note: {
      it: 'Riscrittura adulta del classico.',
      en: 'An adult rewriting of the classic.',
    },
    review: {
      it: 'Larsson regala a Silver una voce e una vita prima del galeone. Lettura perfetta dopo Stevenson.',
      en: 'Larsson gives Silver a voice and a life before the galleon. Perfect reading after Stevenson.',
    },
  },
  {
    id: 'aieng',
    shelf: 'professionale',
    title: same('AI Engineering'),
    author: same('Chip Huyen'),
    cover: '#1f3a8a',
    tag: { it: 'in lettura', en: 'reading' },
    note: {
      it: 'Sistemi LLM in produzione: evaluation, costi, guardrails.',
      en: 'LLM systems in production: evaluation, costs, guardrails.',
    },
    review: {
      it: 'Il libro che mi mancava per smettere di considerare gli LLM una scatola magica. I capitoli su evaluation e costi sono oro.',
      en: 'The book I needed to stop treating LLMs as a magic box. The chapters on evaluation and costs are gold.',
    },
  },
  {
    id: 'staff',
    shelf: 'professionale',
    title: same('The Staff Engineer’s Path'),
    author: same('Tanya Reilly'),
    cover: '#2c6b8f',
    tag: { it: 'prossimo', en: 'up next' },
    note: {
      it: 'Da senior a staff: ambito tecnico e politico.',
      en: 'From senior to staff: technical and political scope.',
    },
    review: {
      it: 'In coda di lettura. Le recensioni promettono molto sull’asse "influenza senza autorità".',
      en: 'In my reading queue. The reviews promise a lot on “influence without authority”.',
    },
  },
  {
    id: 'lddd',
    shelf: 'professionale',
    title: same('Learning Domain-Driven Design'),
    author: same('Vlad Khononov'),
    cover: '#a84a2f',
    tag: { it: 'letto', en: 'read' },
    note: {
      it: 'DDD moderno, asciutto, applicabile.',
      en: 'Modern DDD, lean and applicable.',
    },
    review: {
      it: 'Versione contemporanea del Blue Book di Evans, senza lo zucchero accademico. La parte sui bounded context è la più lucida che ho letto.',
      en: 'A contemporary take on Evans’ Blue Book, without the academic sugar. The part on bounded contexts is the clearest I have read.',
    },
  },
  {
    id: 'cleancode',
    shelf: 'professionale',
    title: same('Clean Code'),
    author: same('Robert C. Martin'),
    cover: '#1a1a1a',
    tag: { it: 'letto', en: 'read' },
    note: {
      it: 'Discusso, citato, comunque utile come prima palestra.',
      en: 'Debated, quoted, still useful as a first training ground.',
    },
    review: {
      it: 'Da leggere e poi mettere in discussione. Il valore non sta nelle regole ma nel ragionare sull’estetica del codice.',
      en: 'Read it, then question it. The value is not in the rules but in thinking about the aesthetics of code.',
    },
  },
  {
    id: 'cleanarch',
    shelf: 'professionale',
    title: same('Clean Architecture'),
    author: same('Robert C. Martin'),
    cover: '#3a3a3a',
    tag: { it: 'letto', en: 'read' },
    note: {
      it: 'Boundaries, dependencies, layers.',
      en: 'Boundaries, dependencies, layers.',
    },
    review: {
      it: 'Mi è piaciuto più di Clean Code. La parte sulle dependencies mi è tornata utile in mille refactoring.',
      en: 'I liked it more than Clean Code. The part on dependencies has helped me in countless refactorings.',
    },
  },
  {
    id: 'ddia',
    shelf: 'professionale',
    title: same('Designing Data-Intensive Applications'),
    author: same('Martin Kleppmann'),
    cover: '#5a3a1a',
    tag: { it: 'letto', en: 'read' },
    note: { it: 'Indispensabile.', en: 'Indispensable.' },
    review: {
      it: 'Il libro che cito più spesso. Storage, replication e consistency spiegati con un livello di chiarezza raro.',
      en: 'The book I quote most often. Storage, replication and consistency explained with rare clarity.',
    },
  },
  {
    id: 'awsdev',
    shelf: 'professionale',
    title: same('AWS Certified Developer · Associate'),
    author: { it: 'certificazione', en: 'certification' },
    cover: '#c79428',
    tag: { it: 'certificazione', en: 'certification' },
    note: { it: 'Conseguito.', en: 'Achieved.' },
    review: {
      it: 'Più operativo che concettuale. Utile per fissare i nomi dei servizi e i pattern minimi.',
      en: 'More operational than conceptual. Useful to fix service names and the basic patterns.',
    },
  },
];
