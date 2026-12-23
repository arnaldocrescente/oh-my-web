import { same } from '../domain/localized';
import type { Post } from '../domain/posts';

/** Newest first. */
export const POSTS: readonly Post[] = [
  {
    id: 'fretboard-sistema-operativo',
    date: '2026-12-23',
    draft: false,
    tags: ['blog', 'personal'],
    title: {
      it: 'La fretboard è un sistema operativo',
      en: 'The fretboard is an operating system',
    },
    excerpt: {
      it: 'Accordatura, pattern e canzoni, lette con gli occhi di un developer.',
      en: 'Tuning, patterns and songs, through the eyes of a developer.',
    },
    tag: { it: 'chitarra', en: 'guitar' },
    minutes: 3,
    art: 'wave',
    body: [
      {
        text: 'Chi inizia a suonare la chitarra impara quasi sempre nello stesso modo: un accordo, poi un altro, poi una scala, tutto a memoria. È come imparare a programmare copiando snippet. Funziona, finché non devi scrivere qualcosa di tuo.',
      },
      {
        text: '*Fretboard Logic SE* di Bill Edwards parte da un’altra domanda: perché la chitarra è accordata proprio così? La risposta mi ha fatto vedere lo strumento come qualcosa che conosco bene. La fretboard è un *sistema operativo*, i pattern sono i pezzi riutilizzabili che ci girano sopra, le canzoni sono il software.',
      },
      {
        heading: 'L’accordatura è il sistema operativo',
        text: 'Legno e corde sono l’hardware. Da soli non dicono dove stanno le note: lo decide l’accordatura. Mi, La, Re, Sol, Si, Mi: tutti intervalli di quarta, tranne uno, la terza maggiore tra Sol e Si. Sembra un’eccezione fastidiosa, invece è la scelta di design che rende comodi gli accordi sotto le dita. E, come un sistema operativo, sta sotto a tutto: non la vedi mentre suoni, ma decide cosa è facile e cosa no.',
      },
      {
        heading: 'Cinque forme, una sola API',
        text: 'Da quell’accordatura escono cinque forme di accordo maggiore: Do, La, Sol, Mi, Re, in inglese *CAGED*. Si incastrano una nell’altra, sempre nello stesso ordine, e coprono tutta la fretboard. Poi il giro ricomincia. È un’interfaccia piccola e stabile: cinque chiamate, valide ovunque.',
      },
      {
        text: 'Un accordo aperto è un valore hardcoded: vale solo lì, in fondo al manico. La stessa forma con il barré diventa una funzione, e il tasto è il parametro. Cambiare tonalità non vuol dire imparare accordi nuovi, vuol dire *passare un argomento diverso*.',
      },
      {
        heading: 'I pattern sono la libreria',
        text: 'Sopra le forme si appoggiano scale e arpeggi. Non sono altre cose da memorizzare: condividono la stessa struttura, vista con più o meno note. L’accordo sono le note suonate insieme, l’arpeggio le stesse note una alla volta, la scala riempie gli spazi in mezzo. Sono moduli piccoli, con una responsabilità chiara, che si compongono bene. Clean Code, ma con sei corde.',
      },
      {
        heading: 'Le canzoni sono il software',
        text: 'Una canzone, a quel punto, è un’applicazione: prende i pattern dalla libreria, li mette in ordine e ci aggiunge la sua logica. Per questo tante canzoni diverse usano gli stessi giri, come tanti prodotti diversi usano gli stessi design pattern. Il valore non sta nel pezzo riutilizzato, sta in *come lo metti insieme*.',
      },
      {
        text: 'Funziona anche al contrario. Se cambi accordatura, per esempio in *open G*, hai installato un altro sistema operativo: le vecchie forme non girano più, ma diventano semplici cose che prima erano scomode. È un trade-off, come sempre.',
      },
      {
        heading: 'Dove l’analogia si ferma',
        text: 'Il software, se è corretto, fa sempre la stessa cosa. Una canzone no. Puoi avere tutti i pattern giusti e suonare qualcosa che compila ma non dice niente: tempo, dinamica e intenzione non stanno in nessuna libreria. Conoscere il sistema serve a questo: a smettere di pensare a dove mettere le dita e iniziare a pensare a cosa vuoi dire.',
      },
    ],
  },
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
    tag: { it: 'architecture', en: 'architecture' },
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
        text: 'Tutti dicono di "fare DDD". Pochi mi sanno spiegare cosa intendono. Dopo qualche anno passato a tradurre il Blue Book in codice vero, ho capito che il valore di DDD non è nella tassonomia (entity, value object, aggregate root) ma in *una sola idea politica*: il bounded context.',
      },
      {
        heading: 'Bounded context come confine organizzativo',
        text: 'Definire un bounded context significa stabilire chi parla con chi, chi decide cosa, e *quale linguaggio* vince in caso di ambiguità. È più una conversazione di product/management che un esercizio di modellazione.',
      },
      {
        heading: 'Lo strumento più sottovalutato: il context map',
        text: 'Il context map è la mappa politica del sistema. Mostra le relazioni di potere tra context — chi è upstream, chi è downstream, chi accetta il modello dell’altro e chi no. La uso in ogni discussione di architettura.',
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
        text: 'Servizi piccoli, con I/O semplice, dove il deploy come single binary è un valore reale. Latency prevedibile, footprint ridotto, ottimo onboarding per chi viene da altri stack.',
      },
      {
        heading: 'Dove scotta',
        text: 'Rich domain model. Scrivere DDD pesante in Go significa combattere il linguaggio. Anche la parte di error handling, dopo un certo livello di nesting, smette di essere "esplicita" e diventa solo verbosa.',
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
        text: 'Tutto il blocco su replication e consistency. Il capitolo sui log come astrazione fondamentale. La parte su batch vs stream processing è ancora il modo migliore di spiegarli a un junior.',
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
        text: 'Perceived latency su asset dinamici personalizzati: A/B testing, geo-routing, autenticazione leggera. Tutto ciò che è "decisione veloce, payload piccolo".',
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
