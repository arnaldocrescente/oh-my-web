import { same } from '../domain/localized';
import type { Project } from '../domain/projects';

/** Shown in this order. */
export const PROJECTS: readonly Project[] = [
  {
    id: 'solution-architecture',
    section: 'professionale',
    title: same('Solution Architecture'),
    excerpt: {
      it: 'Distributed platforms, ownership end-to-end, mentoring.',
      en: 'Distributed platforms, end-to-end ownership, mentoring.',
    },
    tag: same('2024'),
    art: 'desk',
    body: [
      {
        text: {
          it: 'Da febbraio a novembre 2024 sono stato Solution Architect nell’unità “Product and Platform” di Kineton. Ero responsabile del design e dello sviluppo di soluzioni SaaS e basate su microservices nel cloud.',
          en: 'From February to November 2024 I was a Solution Architect in Kineton’s “Product and Platform” unit. I was responsible for designing and developing SaaS and microservices solutions in the cloud.',
        },
      },
      {
        heading: { it: 'Come lavoravamo', en: 'How we worked' },
        text: {
          it: 'Usavamo una vasta gamma di servizi AWS e pratiche di Infrastructure as Code, per garantire la scalabilità e l’affidabilità delle infrastrutture.',
          en: 'We used a wide range of AWS services and Infrastructure as Code practices, to keep our infrastructures scalable and reliable.',
        },
      },
      {
        heading: { it: 'Lo stack', en: 'The stack' },
        text: same(
          'TypeScript, NestJS, Python, FastAPI, AWS, IaC, React, React Native.',
        ),
      },
    ],
  },
  {
    id: 'arnaldo-link',
    section: 'professionale',
    title: same('arnaldo.link'),
    excerpt: {
      it: 'Redesign e riscrittura del sito personale.',
      en: 'Redesign and rewrite of my personal site.',
    },
    tag: same('web'),
    art: 'wave',
    images: [
      {
        src: '/images/arnaldo-link/home.webp',
        alt: {
          it: 'La home del sito nel tema chiaro',
          en: 'The home page in the light theme',
        },
        caption: { it: 'La home, tema chiaro', en: 'The home, light theme' },
      },
      {
        src: '/images/arnaldo-link/libri.webp',
        alt: {
          it: 'Lo scaffale dei libri professionali nel tema scuro',
          en: 'The shelf of professional books in the dark theme',
        },
        caption: {
          it: 'Lo scaffale dei libri, tema scuro',
          en: 'The bookshelf, dark theme',
        },
      },
      {
        src: '/images/arnaldo-link/cv.webp',
        alt: {
          it: 'La pagina del CV nel tema seppia',
          en: 'The CV page in the sepia theme',
        },
        caption: { it: 'Il CV, tema seppia', en: 'The CV, sepia theme' },
      },
    ],
    body: [
      {
        text: {
          it: 'Il sito che stai leggendo: una React app statica, ospitata su GitHub Pages, senza backend e senza database.',
          en: 'The site you are reading: a static React app, hosted on GitHub Pages, with no backend and no database.',
        },
      },
      {
        heading: { it: 'Navigazione e temi', en: 'Navigation and themes' },
        text: {
          it: 'Le sezioni si sfogliano con le frecce o con WASD, e con uno swipe su mobile. I temi sono tre: chiaro, scuro e seppia per la lettura. I disegni si ispirano all’arte, con un tocco di digitale.',
          en: 'You browse the sections with the arrow keys or WASD, and with a swipe on mobile. There are three themes: light, dark, and sepia for reading. The drawings are inspired by art, with a digital touch.',
        },
      },
      {
        heading: { it: 'Un CV senza file', en: 'A CV without files' },
        text: {
          it: 'Non mantengo un documento a parte: la pagina del CV e il PDF leggono gli stessi dati. L’export avviene nel browser, in italiano o in inglese.',
          en: 'I do not maintain a separate document: the CV page and the PDF read the same data. The export runs in the browser, in Italian or English.',
        },
      },
    ],
  },
];
