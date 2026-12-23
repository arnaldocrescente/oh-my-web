import type { Cv } from '../domain/cv';
import { same } from '../domain/localized';

/** Single source for both the CV page and the exported PDF. */
export const CV: Cv = {
  name: 'Arnaldo Crescente',
  headline: 'Senior Full Stack Engineer & Solution Architect',
  profile: {
    it: 'Progetto e sviluppo piattaforme SaaS e a microservizi nel cloud, seguendo il sistema end-to-end. Scrivo il codice secondo le linee guida del “Clean Code” e con approcci che lo rendano manutenibile. Studio attivamente al di fuori dell’orario di lavoro per trovare le migliori soluzioni e rimanere aggiornato, e mi fa piacere prendere parte alla formazione del team.',
    en: 'I design and build SaaS and microservice platforms in the cloud, owning the system end to end. I write code following “Clean Code” guidelines and approaches that keep it maintainable. I actively study outside of work hours to find the best solutions and stay up to date, and I enjoy being involved in team training.',
  },
  links: [
    {
      label: 'linkedin.com/in/arnaldocrescente',
      url: 'https://www.linkedin.com/in/arnaldocrescente/',
    },
    {
      label: 'github.com/arnaldocrescente',
      url: 'https://github.com/arnaldocrescente',
    },
    { label: 'arnaldo.link', url: 'https://arnaldo.link' },
  ],
  skills: [
    {
      label: same('TypeScript & JavaScript'),
      items: same(
        'Node.js, Express.js, NestJS, React, React Native, Next.js, Angular',
      ),
    },
    {
      label: same('Python'),
      items: same('FastAPI, Django, Tornado, Flask'),
    },
    {
      label: same('Cloud'),
      items: {
        it: 'AWS serverless, Infrastructure as Code, SaaS multi-tenant',
        en: 'AWS serverless, Infrastructure as Code, multi-tenant SaaS',
      },
    },
    {
      label: same('DevOps'),
      items: same('CI/CD, Docker, docker-compose, Kubernetes'),
    },
    {
      label: same('Database'),
      items: same('PostgreSQL, DynamoDB, MongoDB, Redis'),
    },
    {
      label: same('Event-driven'),
      items: same('Kafka, ZeroMQ, Pub/Sub, WebSocket'),
    },
  ],
  employments: [
    {
      company: same('Kineton srl'),
      location: { it: 'Napoli', en: 'Naples' },
      roles: [
        {
          title: same('P&P Solution Architect'),
          from: '2024-02',
          description: {
            it: 'Nell’unità “Product and Platform” sono responsabile del design e dello sviluppo di soluzioni innovative SaaS e basate su microservizi nel cloud. Adottiamo una vasta gamma di servizi AWS e pratiche di Infrastructure as Code per garantire la scalabilità e l’affidabilità delle infrastrutture.',
            en: 'Within the “Product and Platform” unit, I am responsible for designing and developing innovative SaaS and cloud-based microservices solutions. We leverage a wide range of AWS services and Infrastructure as Code practices to ensure the scalability and reliability of our infrastructures.',
          },
          tech: [
            'TypeScript',
            'NestJS',
            'Python',
            'FastAPI',
            'AWS',
            'IaC',
            'React',
            'React Native',
          ],
        },
        {
          title: same('Automotive Cloud Specialist'),
          from: '2023-09',
          to: '2024-01',
          description: {
            it: 'Coordinamento e sviluppo di un’applicazione per la pianificazione e l’automazione dei test nel settore automotive. Mi sono occupato della raccolta dei requisiti, della scrittura della documentazione e della produzione di GANTT a lungo termine.',
            en: 'Coordination and development of an application for planning and automating tests in the automotive sector. I was responsible for requirements gathering, documentation writing and long-term GANTT chart production.',
          },
          tech: [
            'Java',
            'Play Framework',
            'Angular',
            'Docker',
            'CI/CD',
            'Amazon ECS',
            'Amazon RDS',
            'Postgres',
            'Redis',
            'Kafka',
            'Python',
            'Grafana',
            'dSPACE',
          ],
        },
        {
          title: same('R&D Expert Full Stack Engineer'),
          from: '2022-01',
          to: '2023-08',
          description: {
            it: 'Ho lavorato principalmente allo sviluppo dell’infrastruttura cloud per i progetti Kinecar e KYMS, nonché alla creazione della soluzione cloud per KineBrain. Mi sono anche occupato della formazione del team.',
            en: 'I mainly worked on the cloud infrastructure for the Kinecar and KYMS projects, and on the creation of the cloud solution for KineBrain. I also took care of team training.',
          },
          tech: [
            'AWS CDK',
            'API Gateway',
            'Cognito',
            'Lambda',
            'IoT Core',
            'DynamoDB',
            'S3',
            'AppSync',
            'Amplify',
            'React',
            'Redux',
            'TypeScript',
            'Node.js',
            'GraphQL',
            'CI/CD',
            'Sentry',
            'Microsoft Clarity',
          ],
        },
      ],
    },
    {
      company: same('Bit4id srl'),
      location: { it: 'Napoli', en: 'Naples' },
      roles: [
        {
          title: same('Senior Full Stack Engineer'),
          from: '2020-01',
          to: '2021-12',
          description: {
            it: 'Ho progettato e sviluppato nuove soluzioni cloud per la gestione delle identità digitali, inclusi un microservizio di autenticazione condiviso tra vari applicativi e un nuovo portale per la pianificazione dei flussi di firma digitale con videoconferenza e aggiornamenti live. Mi sono occupato anche del deployment in ambienti cloud e on-premises.',
            en: 'I designed and developed new cloud solutions for digital identity management, including an authentication microservice shared between various applications and a new portal for planning digital signature workflows with videoconferencing and live updates. I also handled deployment in cloud and on-premises environments.',
          },
          tech: [
            'Angular',
            'Redux',
            'Sass',
            'Django',
            'FastAPI',
            'Tornado',
            'MongoDB',
            'Postgres',
            'AWS Lambda',
            'EC2',
            'S3',
            'API Gateway',
            'Serverless Framework',
            'Nginx',
            'Docker',
            'Redis',
          ],
        },
        {
          title: same('Full Stack Developer'),
          from: '2017-03',
          to: '2019-12',
          description: {
            it: 'Mi sono occupato dello sviluppo di nuove funzionalità e della gestione della soluzione SigningToday, approfondendo crittografia, firma e identità digitale. Ho gestito il rapporto con vari clienti per la raccolta dei requisiti, lo sviluppo e il supporto.',
            en: 'I handled the development of new features and the management of the SigningToday solution, deepening my knowledge of cryptography, digital signature and digital identity. I also managed relationships with various clients for requirements gathering, development and support.',
          },
          tech: [
            'JavaScript',
            'KnockoutJS',
            'Sass',
            'Gulp',
            'Postgres',
            'Django',
            'Tornado',
            'Flask',
            'REST',
            'SOAP',
            'Docker',
            'Nginx',
            'Redis',
          ],
        },
      ],
    },
    {
      company: same('Bitaly sas'),
      location: { it: 'Roma', en: 'Rome' },
      roles: [
        {
          title: same('Full Stack Developer'),
          from: '2015-04',
          to: '2017-02',
          description: {
            it: 'Ho sviluppato soluzioni per clienti nei settori media e militare: web application, applicativi real-time in C e C++ e applicativi Windows desktop. Ho inoltre sviluppato un gestionale per la vendita di lamiere che permette la scelta del taglio personalizzato direttamente sul sito, con anteprima.',
            en: 'I developed solutions for clients in the media and military sectors: web applications, real-time applications in C and C++ and Windows desktop applications. I also developed a management system for the sale of metal sheets, with customized cuts chosen directly on the website with a preview.',
          },
          tech: [
            'PHP',
            'Laravel',
            'JavaScript',
            'jQuery',
            'Sass',
            'Gulp',
            'C',
            'C++',
            'C#',
            '.NET',
            'WPF',
            'Xamarin',
          ],
        },
      ],
    },
    {
      company: same('Lasting Dynamics srl'),
      location: { it: 'Napoli', en: 'Naples' },
      siteOnly: true,
      roles: [
        {
          title: same('Frontend Developer'),
          from: '2016-05',
          to: '2016-06',
          description: {
            it: 'Ho lavorato al front-end di un’applicazione iOS e Android per l’organizzazione di eventi, corredata di chat.',
            en: 'I worked on the front end of an iOS and Android application for organizing events, with a built-in chat.',
          },
          tech: ['Apache Cordova', 'JavaScript', 'CSS', 'HTML'],
        },
      ],
    },
    {
      company: same('Lumilab srls'),
      location: { it: 'Napoli', en: 'Naples' },
      siteOnly: true,
      roles: [
        {
          title: same('Frontend Developer'),
          from: '2015-09',
          to: '2016-02',
          description: {
            it: 'Ho sviluppato un’applicazione di bike sharing per dispositivi Windows Phone.',
            en: 'I developed a bike-sharing application for Windows Phone devices.',
          },
          tech: ['Universal App', 'C#'],
        },
      ],
    },
    {
      company: same('Study & Fun'),
      location: { it: 'Napoli', en: 'Naples' },
      siteOnly: true,
      roles: [
        {
          title: {
            it: 'Sessioni sicure e mini CMS in PHP',
            en: 'Secure sessions and a mini CMS in PHP',
          },
          from: '2015-06',
          to: '2015-06',
          description: {
            it: 'Una classe per sessioni sicure su database, protetta dai principali attacchi (brute force, SQL injection, session hijacking, network eavesdropping, XSS), e un mini CMS per blog e siti vetrina.',
            en: 'A class for secure, database-backed sessions, protected against the main attacks (brute force, SQL injection, session hijacking, network eavesdropping, XSS), and a mini CMS for blogs and showcase sites.',
          },
          tech: ['PHP5', 'MySQLi', 'JavaScript', 'jQuery', 'CSS'],
        },
        {
          title: {
            it: 'Un Pac-Man alternativo in C',
            en: 'An alternative Pac-Man in C',
          },
          from: '2015-03',
          to: '2015-05',
          description: {
            it: 'Un gioco basato su Pac-Man ma con obiettivi diversi: codice strutturato simulando la programmazione a oggetti, labirinto come grafo implicito e un’IA che rende autonome le guardie.',
            en: 'A game based on Pac-Man but with different goals: code structured to simulate object-oriented programming, the maze as an implicit graph and an AI that makes the guards autonomous.',
          },
          tech: ['C'],
        },
      ],
    },
  ],
  education: [
    {
      title: { it: 'Laurea in Informatica', en: 'Degree in Computer Science' },
      institution: 'Università degli Studi di Napoli Federico II',
      location: { it: 'Napoli', en: 'Naples' },
      date: '2016-03',
      detail: {
        it: 'Tesi: “Sviluppo Applicazione mobile Bike Sharing Napoli per dispositivi Windows Phone”',
        en: 'Thesis: “Development of the Bike Sharing Napoli mobile application for Windows Phone devices”',
      },
    },
  ],
  hobbies: {
    it: 'Rugby, cucina, trekking, fai da te, chitarra, viaggi, tecnologia',
    en: 'Rugby, cooking, trekking, DIY, guitar, travel, technology',
  },
};
