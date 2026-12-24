import type { Cv } from '../domain/cv';
import { same } from '../domain/localized';

/** Single source for both the CV page and the exported PDF. */
export const CV: Cv = {
  name: 'Arnaldo Crescente',
  headline: 'Full Stack Software Engineer & Technical Leader',
  profile: [
    {
      it: 'Full Stack Software Engineer e Technical Leader con esperienza nell’intero ciclo di sviluppo del software, dalla progettazione di architetture e servizi backend alla realizzazione di interfacce frontend, fino all’integrazione di sistemi, servizi cloud e piattaforme orientate ai dati. Lavoro con linguaggi e tecnologie differenti, scegliendo gli strumenti più adatti al contesto, con una particolare attenzione alla scalabilità, alla manutenibilità e alla rapida validazione di soluzioni SaaS attraverso POC e MVP.',
      en: 'Full Stack Software Engineer and Technical Leader with experience across the whole software development lifecycle, from designing architectures and backend services to building frontend interfaces, up to integrating systems, cloud services and data-oriented platforms. I work with different languages and technologies, choosing the tools that best fit the context, with particular attention to scalability, maintainability and the rapid validation of SaaS solutions through POCs and MVPs.',
    },
    {
      it: 'Nel corso della mia esperienza ho progettato e mantenuto applicazioni responsabili della raccolta, elaborazione, persistenza e distribuzione dei dati, sviluppando competenze su database relazionali, NoSQL, key-value e graph database. Il modo di sviluppare software sta cambiando rapidamente grazie all’AI: integro GitHub Copilot e Claude nel lavoro quotidiano e utilizzo servizi managed come Microsoft Copilot Studio e Azure AI Foundry per realizzare agenti capaci di supportare e automatizzare flussi applicativi e operativi.',
      en: 'Over the years I have designed and maintained applications responsible for collecting, processing, persisting and distributing data, building skills in relational, NoSQL, key-value and graph databases. AI is rapidly changing the way software is developed: I use GitHub Copilot and Claude in my daily work, and managed services such as Microsoft Copilot Studio and Azure AI Foundry to build agents that support and automate application and operational workflows.',
    },
    {
      it: 'Implemento rapidamente idee in POC e MVP e le integro nei prodotti lavorando a stretto contatto con gli stakeholder. Opero in contesti Agile, con esperienza sia in Scrum sia in Kanban, bilanciando velocità di consegna e solidità tecnica: quando il contesto lo richiede applico principi di Clean Code, riduco il technical debt e rafforzo l’architettura. Contribuisco alla crescita del team attraverso condivisione delle conoscenze, supporto tecnico e leadership.',
      en: 'I quickly turn ideas into POCs and MVPs and integrate them into products, working closely with stakeholders. I work in Agile contexts, with experience in both Scrum and Kanban, balancing delivery speed and technical soundness: when the context calls for it, I apply Clean Code principles, reduce technical debt and strengthen the architecture. I help the team grow through knowledge sharing, technical support and leadership.',
    },
    {
      it: 'Attualmente sto orientando il mio percorso verso il Data Engineering, approfondendo piattaforme dati moderne, elaborazione distribuita e pipeline, e verso lo sviluppo di agenti AI. Il mio obiettivo è unire software engineering, dati e intelligenza artificiale per costruire soluzioni affidabili in cui applicazioni, piattaforme dati e agenti lavorino in modo integrato.',
      en: 'I am currently steering my career towards Data Engineering, going deeper into modern data platforms, distributed processing and pipelines, and towards the development of AI agents. My goal is to bring together software engineering, data and artificial intelligence to build reliable solutions where applications, data platforms and agents work as one.',
    },
  ],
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
        it: 'AWS, Microsoft Azure, servizi serverless e managed, Infrastructure as Code',
        en: 'AWS, Microsoft Azure, serverless and managed services, Infrastructure as Code',
      },
    },
    {
      label: same('Container'),
      items: same('Docker, Docker Compose, Kubernetes'),
    },
    {
      label: same('Database'),
      items: {
        it: 'PostgreSQL, DynamoDB, MongoDB; relazionali, NoSQL, key-value e graph database',
        en: 'PostgreSQL, DynamoDB, MongoDB; relational, NoSQL, key-value and graph databases',
      },
    },
    {
      label: same('Data Engineering'),
      items: same('Databricks, PySpark, SQL'),
    },
    {
      label: same('Event-driven'),
      items: same('Kafka, RabbitMQ, Pub/Sub, WebSocket'),
    },
    {
      label: same('AI Agents'),
      items: same(
        'Microsoft Copilot Studio, Azure AI Foundry, GitHub Copilot, Claude',
      ),
    },
  ],
  employments: [
    {
      company: same('AgileLab'),
      location: same('Remote'),
      roles: [
        {
          title: same('Software Engineer'),
          from: '2026-05',
          description: {
            it: 'In qualità di Full Stack Software Engineer, offro supporto sull’intero stack di diversi progetti, contribuendo allo sviluppo backend e frontend, all’integrazione tra sistemi, ai servizi cloud e alla gestione dei dati. Progetto e realizzo agenti AI attraverso servizi managed come Microsoft Copilot Studio e Azure AI Foundry, con l’obiettivo di supportare e automatizzare flussi applicativi e operativi. Parallelamente, lavoro su soluzioni orientate ai dati, facendo leva sull’esperienza maturata nella progettazione e manutenzione di sistemi responsabili della raccolta, elaborazione, persistenza e distribuzione dei dati. Queste attività stanno progressivamente ampliando il mio ruolo verso il Data Engineering, mantenendo una visione end-to-end tipica dello sviluppo Full Stack.',
            en: 'As a Full Stack Software Engineer, I support the entire stack of several projects, contributing to backend and frontend development, system integration, cloud services and data management. I design and build AI agents with managed services such as Microsoft Copilot Studio and Azure AI Foundry, to support and automate application and operational workflows. In parallel, I work on data-oriented solutions, drawing on my experience in designing and maintaining systems responsible for collecting, processing, persisting and distributing data. This work is gradually extending my role towards Data Engineering, while keeping the end-to-end view typical of Full Stack development.',
          },
          tech: [
            'Microsoft Copilot Studio',
            'Azure AI Foundry',
            'Databricks',
            'PySpark',
            'SQL',
            'PostgreSQL',
            'Kafka',
          ],
        },
      ],
    },
    {
      company: same('BHBlasted'),
      location: same('Caserta'),
      roles: [
        {
          title: same('Lead Developer'),
          from: '2024-11',
          to: '2026-04',
          description: {
            it: 'Ho guidato l’evoluzione tecnologica e l’architettura dei prodotti all’interno del team tecnico, adottando metodologie Agile, principalmente Scrum e Kanban. Abbiamo lavorato con uno stack moderno basato su microservices orchestrati con Kubernetes, prevalentemente in Node.js e TypeScript, applicando i principi della Clean Architecture per garantire scalabilità e manutenibilità. Abbiamo integrato strumenti AI-driven come GitHub Copilot e Claude per accelerare lo sviluppo e realizzato internamente modelli di intelligenza artificiale da integrare nei prodotti, contribuendo all’innovazione continua dell’azienda.',
            en: 'I led the technological evolution and the architecture of the products within the technical team, adopting Agile methodologies, mainly Scrum and Kanban. We worked with a modern stack based on microservices orchestrated with Kubernetes, mostly in Node.js and TypeScript, applying Clean Architecture principles to ensure scalability and maintainability. We adopted AI-driven tools such as GitHub Copilot and Claude to speed up development, and built artificial intelligence models in-house to integrate into the products, contributing to the company’s continuous innovation.',
          },
          tech: [
            'Node.js',
            'TypeScript',
            'React',
            'NestJS',
            'Kubernetes',
            'Redis',
            'RabbitMQ',
            'CI/CD',
            'Go',
            'Python',
            'GitHub Copilot',
            'Claude',
          ],
        },
      ],
    },
    {
      company: same('Kineton srl'),
      location: { it: 'Napoli', en: 'Naples' },
      roles: [
        {
          title: same('P&P Solution Architect'),
          from: '2024-02',
          to: '2024-11',
          description: {
            it: 'Nell’unità “Product and Platform” sono stato responsabile del design e dello sviluppo di soluzioni innovative SaaS e basate su microservices nel cloud. Abbiamo adottato una vasta gamma di servizi AWS e pratiche di Infrastructure as Code per garantire la scalabilità e l’affidabilità delle infrastrutture. Per il frontend abbiamo impiegato React e React Native, con un uso rigoroso di TypeScript per migliorare la manutenibilità e la scalabilità del codice.',
            en: 'Within the “Product and Platform” unit, I was responsible for designing and developing innovative SaaS and cloud-based microservices solutions. We leveraged a wide range of AWS services and Infrastructure as Code practices to ensure the scalability and reliability of our infrastructures. For the frontend we used React and React Native, with strict TypeScript to improve the maintainability and scalability of the code.',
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
            it: 'Coordinamento e sviluppo di un’applicazione per il planning e la test automation nel settore automotive. Mi sono occupato della raccolta dei requisiti, della scrittura della documentazione e della produzione di GANTT a lungo termine.',
            en: 'Coordination and development of an application for planning and automating tests in the automotive sector. I was responsible for requirements gathering, documentation writing and long-term GANTT chart production.',
          },
          tech: [
            'Java',
            'Play Framework',
            'Angular',
            'Docker',
            'CI/CD',
            'AWS',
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
            'REST',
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
            it: 'Ho progettato e sviluppato nuove soluzioni cloud per la gestione delle identità digitali, inclusi un microservice di autenticazione condiviso tra vari applicativi e un nuovo portale per la pianificazione dei flussi di firma digitale con videoconferenza e aggiornamenti live. Mi sono occupato anche del deployment in ambienti cloud e on-premises.',
            en: 'I designed and developed new cloud solutions for digital identity management, including an authentication microservice shared between various applications and a new portal for planning digital signature workflows with videoconferencing and live updates. I also handled deployment in cloud and on-premises environments.',
          },
          tech: [
            'Angular',
            'Redux',
            'Sass',
            'Python',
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
            'Python',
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
            it: 'Un gioco basato su Pac-Man ma con obiettivi diversi: codice strutturato simulando l’object-oriented programming, labirinto come implicit graph e un’AI che rende autonome le guardie.',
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
    it: 'Rugby, cucina, trekking, fai da te, chitarra, viaggi, tecnologia, le sfide',
    en: 'Rugby, cooking, trekking, DIY, guitar, travel, technology, challenges',
  },
};
