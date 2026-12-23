import { same } from '../domain/localized';
import type { Post } from '../domain/posts';

/** Newest first. In `text`, *asterisks* mark emphasis. */
export const POSTS: readonly Post[] = [
  {
    id: 'sa-pratica',
    date: '2026-04-15',
    draft: true,
    title: {
      it: 'Solution architecture, in pratica',
      en: 'Solution architecture, in practice',
    },
    excerpt: {
      it: 'Come traduco requisiti confusi in un design documentabile — un template che uso ogni lunedì.',
      en: 'How I turn fuzzy requirements into a design you can document: a template I use every Monday.',
    },
    tag: { it: 'architettura', en: 'architecture' },
    minutes: 8,
    art: 'desk',
    body: [
      {
        text: 'Lunedì mattina. C’è un nuovo progetto, un brief vago, due stakeholder con priorità diverse e un sospetto: che si finisca a scrivere codice prima di aver capito cosa scrivere.',
      },
      {
        text: 'Negli anni ho ridotto questo rischio con un’unica abitudine: prima di disegnare, prima di stimare, prima di tutto, scrivo un *solution brief* di una pagina. Una pagina sola, sempre con la stessa struttura.',
      },
      {
        heading: 'Le sei sezioni che uso',
        text: 'Problema. Vincoli. Opzioni considerate. Decisione. Conseguenze. Cose che restano aperte. Sembra banale, ma costringe a fare ordine: ogni sezione che non riesco a riempire è una zona grigia, e le zone grigie sono i futuri bug.',
      },
      {
        text: 'La parte che funziona meglio è "opzioni considerate". Documentare almeno tre alternative — anche solo per scartarle — fa due cose: aiuta chi legge in futuro, e aiuta me adesso a non innamorarmi della prima idea.',
      },
      {
        heading: 'Cosa cambia con il tempo',
        text: 'I brief più vecchi che rileggo oggi mi imbarazzano un po’. Sono pieni di certezze. Quelli più recenti sono più cauti, più "questo è ciò che penso oggi, sapendo questo". Trovo che sia il segno migliore di crescita: non saper di più, ma *sapere di sapere meno*.',
      },
    ],
  },
  {
    id: 'aieng-notes',
    date: '2026-03-02',
    draft: true,
    title: {
      it: 'AI Engineering — note dal libro di Chip Huyen',
      en: 'AI Engineering: notes on Chip Huyen’s book',
    },
    excerpt: {
      it: 'Evaluation, guardrails, costi. Quello che mi ha sorpreso dei primi capitoli.',
      en: 'Evaluation, guardrails, costs. What surprised me in the first chapters.',
    },
    tag: { it: 'lettura', en: 'reading' },
    minutes: 6,
    art: 'stars',
    body: [
      {
        text: 'Sto leggendo *AI Engineering* di Chip Huyen e mi sta cambiando il modo in cui penso ai sistemi LLM in produzione. Ho preso appunti — qui i tre passaggi che mi hanno colpito di più nei primi capitoli.',
      },
      {
        heading: 'Evaluation prima di tutto',
        text: 'La metrica viene prima del modello. Sembra ovvio, ma nella pratica costruiamo prima e misuriamo dopo. Huyen ribalta l’ordine: cosa significa per il tuo prodotto "questa risposta è buona"? Se non sai rispondere, non hai un sistema da valutare, hai una demo.',
      },
      {
        heading: 'Costi come vincolo di design',
        text: 'I costi non sono un fastidio operativo, sono un vincolo architetturale. Cambiano cosa puoi e cosa non puoi fare, e devono entrare nelle decisioni di design dal giorno zero.',
      },
      {
        heading: 'Guardrails non sono "filtri"',
        text: 'L’idea di guardrail come componente di sistema, con il suo proprio modello di evaluation e il suo SLO, è stata la cosa più nuova per me. Ho passato troppo tempo a pensare ai guardrail come a una regex più sofisticata.',
      },
    ],
  },
  {
    id: 'ddd-davvero',
    date: '2026-01-20',
    draft: true,
    title: { it: 'DDD, ma per davvero', en: 'DDD, but for real' },
    excerpt: {
      it: 'Bounded context come strumento politico, non solo tecnico.',
      en: 'The bounded context as a political tool, not just a technical one.',
    },
    tag: { it: 'metodo', en: 'method' },
    minutes: 7,
    art: 'wave',
    body: [
      {
        text: 'Tutti dicono di "fare DDD". Pochi mi sanno spiegare cosa intendono. Dopo qualche anno passato a tradurre il libro blu in codice vero, ho capito che il valore di DDD non è nella tassonomia (entity, value object, aggregate root) ma in *una sola idea politica*: il bounded context.',
      },
      {
        heading: 'Bounded context come confine organizzativo',
        text: 'Definire un bounded context significa stabilire chi parla con chi, chi decide cosa, e *quale linguaggio* vince in caso di ambiguità. È più una conversazione di product/management che un esercizio di modellazione.',
      },
      {
        heading: 'Lo strumento più sottovalutato: il context map',
        text: 'Il context map è la mappa politica del sistema. Mostra le relazioni di potere tra contesti — chi è upstream, chi è downstream, chi accetta il modello dell’altro e chi no. La uso in ogni discussione di architettura.',
      },
    ],
  },
  {
    id: 'rugby-review',
    date: '2025-11-08',
    draft: true,
    title: { it: 'Il rugby e il code review', en: 'Rugby and code review' },
    excerpt: {
      it: 'Tre cose che ho imparato in campo e che uso al lavoro ogni settimana.',
      en: 'Three things I learned on the pitch and use at work every week.',
    },
    tag: same('team'),
    minutes: 5,
    art: 'cypress',
    body: [
      {
        text: 'Gioco a rugby da quindici anni. Faccio code review da dieci. Le tre cose che ho imparato in campo e che porto al lavoro ogni settimana.',
      },
      {
        heading: '1. Il pallone è del gruppo',
        text: 'Nessuno tiene il pallone più del necessario. Se lo tieni troppo, vieni placcato. Vale anche per il codice: tenersi un branch aperto per giorni è un placcaggio garantito.',
      },
      {
        heading: '2. Si parla in difesa',
        text: 'In difesa, chi tace lascia un buco. Ogni placcaggio è preceduto da una chiamata. Lo stesso vale nelle review: il commento più utile è quello detto, non quello scritto in un blocco di linee con tre thread.',
      },
      {
        heading: '3. Si vince in 15',
        text: 'Non c’è un MVP del rugby. La squadra che vince è quella che si copre meglio i buchi. Il codice migliore è quello che chiunque del team può modificare la mattina dopo.',
      },
    ],
  },
  {
    id: 'go-services',
    date: '2025-09-14',
    draft: true,
    title: { it: 'Go per services interni', en: 'Go for internal services' },
    excerpt: {
      it: 'Quando vale la pena, quando no. Un caso concreto.',
      en: 'When it is worth it, when it is not. A concrete case.',
    },
    tag: same('tooling'),
    minutes: 6,
    art: 'desk',
    body: [
      {
        text: 'Ho scritto tre service interni in Go nell’ultimo anno. Riassumo qui dove ha brillato e dove ha scottato, sapendo che la mia intuizione iniziale ("Go è un default sicuro") era troppo ottimistica.',
      },
      {
        heading: 'Dove brilla',
        text: 'Servizi piccoli, con I/O semplice, dove il deploy come singolo binario è un valore reale. Latenze prevedibili, footprint ridotto, ottimo onboarding per chi viene da altri stack.',
      },
      {
        heading: 'Dove scotta',
        text: 'Modelli di dominio ricchi. Scrivere DDD pesante in Go significa combattere il linguaggio. Anche la parte di error handling, dopo un certo livello di nesting, smette di essere "esplicita" e diventa solo verbosa.',
      },
      {
        heading: 'Quando lo userei ancora',
        text: 'Per CLI interne, per service di edge molto puntuali, per tooling. Per il core di prodotto preferisco linguaggi con tipi più espressivi.',
      },
    ],
  },
  {
    id: 'ddia-revisited',
    date: '2025-07-30',
    draft: true,
    title: {
      it: 'DDIA, riletto dopo cinque anni',
      en: 'DDIA, reread five years later',
    },
    excerpt: {
      it: 'Cosa rileggerei prima e cosa salterei oggi.',
      en: 'What I would reread first and what I would skip today.',
    },
    tag: { it: 'lettura', en: 'reading' },
    minutes: 9,
    art: 'stars',
    body: [
      {
        text: 'Cinque anni dopo la prima lettura, ho rimesso le mani su *Designing Data-Intensive Applications*. Cosa rileggerei prima oggi, e cosa salterei.',
      },
      {
        heading: 'Capitoli che invecchiano benissimo',
        text: 'Tutto il blocco su replicazione e consistenza. Il capitolo sui log come astrazione fondamentale. La parte su batch vs stream processing è ancora il modo migliore di spiegarli a un junior.',
      },
      {
        heading: 'Capitoli che oggi salterei',
        text: 'Le panoramiche su prodotti specifici. Cinque anni dopo le versioni sono cambiate, alcune scelte sono invecchiate diversamente. Il libro funziona meglio come palestra concettuale che come guida ai prodotti.',
      },
    ],
  },
  {
    id: 'mentoring',
    date: '2025-06-05',
    draft: true,
    title: {
      it: 'Mentoring senza paternalismo',
      en: 'Mentoring without paternalism',
    },
    excerpt: {
      it: 'Domande utili, errori in cui sono caduto, cose che dico solo ora.',
      en: 'Useful questions, mistakes I made, things I only say now.',
    },
    tag: same('team'),
    minutes: 7,
    art: 'wave',
    body: [
      {
        text: 'Faccio mentoring da abbastanza tempo da aver fatto tutti gli errori comuni. Quello che dico ai nuovi mentor — e che vorrei aver sentito io a 28 anni.',
      },
      {
        heading: 'Le domande valgono più dei consigli',
        text: 'Un consiglio dato troppo presto chiude la conversazione. Una buona domanda la apre. La migliore che conosco è "cosa hai già provato?".',
      },
      {
        heading: 'Non sei lì per risolvere',
        text: 'Stai lì per restituire a chi hai davanti la sua stessa intelligenza, ma con un po’ più di tempo per pensare. Risolvere il problema è un effetto collaterale.',
      },
    ],
  },
  {
    id: 'edge-runtime',
    date: '2025-04-12',
    draft: true,
    title: {
      it: 'Edge runtime e i suoi limiti',
      en: 'Edge runtimes and their limits',
    },
    excerpt: {
      it: 'Dove brilla, dove scotta. Tre progetti veri.',
      en: 'Where they shine, where they burn. Three real projects.',
    },
    tag: same('tooling'),
    minutes: 8,
    art: 'desk',
    body: [
      {
        text: 'Edge runtime, in tre progetti veri: dove ha brillato, dove ha scottato, e cosa farei diverso.',
      },
      {
        heading: 'Dove brilla',
        text: 'Latenza percepita su asset dinamici personalizzati: A/B testing, geo-routing, autenticazione leggera. Tutto ciò che è "decisione veloce, payload piccolo".',
      },
      {
        heading: 'Dove scotta',
        text: 'Tutto ciò che richiede stato. La storia con i database è ancora dolorosa, e ogni caso non banale finisce a ridisegnare l’architettura attorno a vincoli del runtime.',
      },
    ],
  },
  {
    id: 'legno-codice',
    date: '2025-02-22',
    draft: true,
    title: { it: 'Il legno e il codice', en: 'Wood and code' },
    excerpt: {
      it: 'Cosa la pialla insegna alle review.',
      en: 'What the hand plane teaches about reviews.',
    },
    tag: { it: 'note', en: 'notes' },
    minutes: 4,
    art: 'cypress',
    body: [
      {
        text: 'Faccio legno nei weekend. La cosa che mi ha sorpreso è quanto la pialla mi abbia insegnato sulle review.',
      },
      {
        heading: 'Si toglie, non si aggiunge',
        text: 'Il legno bello è quello a cui hai tolto la cosa giusta. Le review migliori che ho dato sono quelle in cui ho commentato "togli questo", non "aggiungi quello".',
      },
      {
        heading: 'Si lavora nella direzione del legno',
        text: 'Se piallaggi controvena, strappi le fibre. Se commenti contro la sensibilità di chi ha scritto il codice, strappi le persone. Direzione e tono contano quanto il contenuto.',
      },
    ],
  },
];
