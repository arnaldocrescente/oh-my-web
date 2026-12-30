import { same } from '../domain/localized';
import type { Post } from '../domain/posts';

/** Newest first. */
export const POSTS: readonly Post[] = [
  {
    id: 'bug-e-monitoring',
    date: '2026-12-29',
    draft: true,
    title: {
      it: 'Mai sprecare un buon bug',
      en: 'Never waste a good bug',
    },
    excerpt: {
      it: 'Ore di debug lasciano il segno. Con un po’ di metodo diventano monitoring, uno standard e qualcosa da insegnare.',
      en: 'Hours of debugging leave a mark. With a bit of method they become monitoring, a standard and something to teach.',
    },
    tag: same('monitoring'),
    minutes: 5,
    images: [
      {
        src: '/images/bug-e-monitoring/tre-occhi.webp',
        alt: {
          it: 'Quadro cubista: su un tavolo inclinato un telefono, un arco, tre cubi, due cilindri e una fila di tessere, collegati da frecce nere. Un collegamento è spezzato, in rosso. A destra un volto con tre occhi, metà di profilo e metà di fronte, segue una linea gialla che attraversa la scena.',
          en: 'A cubist painting: on a tilted table a phone, an arch, three cubes, two cylinders and a row of tiles, joined by black arrows. One link is broken, in red. On the right a face with three eyes, half in profile and half from the front, follows a yellow line that crosses the scene.',
        },
        label: {
          title: {
            it: 'Tre occhi sul sistema',
            en: 'Three eyes on the system',
          },
          summary: {
            it: 'Log, metrics e trace, nello stesso volto',
            en: 'Logs, metrics and traces, in a single face',
          },
          facts: [
            {
              it: 'Composizione cubista disegnata in codice, dipinta come un olio su tela',
              en: 'Cubist composition drawn in code, painted like an oil on canvas',
            },
          ],
          text: {
            it: 'Il diagramma di architettura c’è tutto: il client a sinistra, il gateway ad arco, tre service, due database e una queue con quattro messaggi in attesa. Come in ogni diagramma, le frecce sembrano funzionare tutte. Una è rotta, e sul foglio in alto restano un 503, tre retry e un trace_id con il punto di domanda. Il volto a destra ha un occhio per i log, uno per le metrics e uno per le trace. La linea gialla attraversa il sistema e arriva fino a lì. Il dito è già sul database.',
            en: 'The whole architecture diagram is there: the client on the left, the gateway as an arch, three services, two databases and a queue with four messages waiting. As in every diagram, all the arrows look as if they work. One is broken, and the sheet at the top holds a 503, three retries and a trace_id with a question mark. The face on the right has one eye for logs, one for metrics and one for traces. The yellow line crosses the system and ends there. The finger is already on the database.',
          },
        },
      },
    ],
    body: [
      {
        text: {
          it: 'C’è un bug che ci ha segnato: ore di debug prima di riuscire a risolverlo. Un’esperienza così non la dimentichi, e sembra già una lezione imparata. Poi arriva il bug successivo, diverso dal primo, e ti accorgi che ricordare la fatica non ti ha reso più veloce.',
          en: 'There is a bug that left its mark on us: hours of debugging before we managed to fix it. You do not forget an experience like that, and it already feels like a lesson learned. Then the next bug comes along, different from the first, and you notice that remembering the effort has not made you any faster.',
        },
      },
      {
        text: {
          it: 'Eppure la testa è pronta a cambiare. Il 23 dicembre il MIT ha pubblicato [uno studio](https://news.mit.edu/2026/study-may-explain-how-adult-brain-can-learn-new-information-quickly-1223) su un meccanismo che può spiegare come il cervello adulto impari da una sola esperienza, o da poche. È stato osservato nei topi, quindi prendila come analogia, ma toglie una scusa a chi dice “ormai lavoro così”. Un bug da ore di debug è proprio una di quelle esperienze. Sta a te decidere se farne un aneddoto o un metodo.',
          en: 'And yet the mind is ready to change. On 23 December MIT published [a study](https://news.mit.edu/2026/study-may-explain-how-adult-brain-can-learn-new-information-quickly-1223) on a mechanism that may explain how the adult brain learns from a single experience, or from a few. It was observed in mice, so take it as an analogy, but it removes one excuse for anyone who says “this is how I work by now”. A bug that costs hours of debugging is exactly that kind of experience. Whether it becomes an anecdote or a method is up to you.',
        },
      },
      {
        heading: {
          it: 'Riapri il bug quando è già chiuso',
          en: 'Reopen the bug once it is closed',
        },
        text: {
          it: 'Il metodo comincia quando il fix è già in produzione e tutti vorrebbero non parlarne più. Prima di chiudere il ticket, ripercorri quelle ore e guarda dove sono finite. Di solito il fix occupa una riga, e il resto del tempo è servito a capire quale. Per ricostruirlo bastano tre domande:',
          en: 'The method starts when the fix is already in production and everyone would rather never speak of it again. Before you close the ticket, walk back through those hours and see where they went. The fix usually takes one line, and the rest of the time went into finding out which. Three questions are enough to piece it together:',
        },
      },
      {
        items: [
          {
            it: 'Quale segnale avrebbe mostrato il problema prima di noi?',
            en: 'Which signal would have shown the problem before we did?',
          },
          {
            it: 'Quale domanda abbiamo fatto al sistema senza avere risposta?',
            en: 'Which question did we ask the system and get no answer to?',
          },
          {
            it: 'Quale ipotesi sbagliata è durata di più, e quale dato l’avrebbe smentita?',
            en: 'Which wrong theory lasted longest, and which piece of data would have ruled it out?',
          },
        ],
      },
      {
        text: {
          it: 'Le risposte portano quasi sempre nello stesso posto: il problema c’era, ma nessuno poteva vederlo. Mancava un log, una metrica, un alert. In altre parole mancava il monitoring, ed è da lì che conviene ripartire.',
          en: 'The answers almost always lead to the same place: the problem was there, but nobody could see it. A log was missing, or a metric, or an alert. In other words, monitoring was missing, and that is the place to start again from.',
        },
      },
      {
        heading: {
          it: 'Se sei senior, studia per primo',
          en: 'If you are a senior, study first',
        },
        text: {
          it: 'Ripartire vuol dire studiare, e il primo a farlo dovrebbe essere il senior. Ha l’esperienza per riconoscere cosa serve davvero e il senso critico per scartare il resto. Di solito quel senso critico lo usiamo per spiegare perché la novità di turno non funzionerà, e ci riesce benissimo. Rende di più se lo usi per provare una tecnologia nuova su un problema che conosci e raccontare al team cosa regge e cosa no.',
          en: 'Starting again means studying, and the senior should be the first to do it. Seniors have the experience to recognise what is really needed and the critical eye to discard the rest. We usually spend that critical eye on explaining why the latest novelty will not work, and we are very good at it. It pays off more when you use it to try a new technology on a problem you know, and tell the team what holds up and what does not.',
        },
      },
      {
        text: {
          it: 'Nel monitoring, per fortuna, le basi sono poche. Il libro SRE di Google parte dai [four golden signals](https://sre.google/sre-book/monitoring-distributed-systems/), cioè latency, traffic, errors e saturation, e insegna a distinguere il sintomo dalla causa: cosa è rotto e perché. Si leggono in un’ora. Usarle mentre la produzione è ferma è un’altra storia, e lì serve ripetizione. Riprendi il tuo bug e prova a risolverlo di nuovo solo con log, metrics e trace, senza aprire il codice. Il punto in cui ti blocchi è il prossimo pezzo da studiare, oppure l’instrumentation che ancora manca.',
          en: 'In monitoring, luckily, the basics are few. Google’s SRE book starts from the [four golden signals](https://sre.google/sre-book/monitoring-distributed-systems/), latency, traffic, errors and saturation, and teaches you to tell the symptom from the cause: what is broken and why. They take an hour to read. Using them while production is down is another story, and that takes repetition. Go back to your bug and try to solve it again with logs, metrics and traces alone, without opening the code. The point where you get stuck is the next thing to study, or the instrumentation that is still missing.',
        },
      },
      {
        heading: {
          it: 'Trasforma la lezione in uno standard',
          en: 'Turn the lesson into a standard',
        },
        text: {
          it: 'A quel punto sai cosa serve, e resta da costruirlo. È il momento in cui di solito tutto si ferma, perché structured logging, distributed tracing, dashboard, alerting rule e runbook sono lavoro lungo e poco glorioso. Oggi una soluzione possibile è affidarne la prima versione all’AI: un agent la prepara volentieri, e senza dire “lo facciamo nel prossimo sprint”. Dagli l’architettura, i flussi critici e le risposte alle tre domande, poi fai code review come faresti con chiunque. Ecco come può essere una buona alerting rule:',
          en: 'By now you know what you need, and it still has to be built. This is where everything usually stops, because structured logging, distributed tracing, dashboards, alerting rules and runbooks are long work with little glory. One possible solution today is to hand the first version to AI: an agent will gladly prepare it, and without saying “let’s do it next sprint”. Give it the architecture, the critical flows and the answers to the three questions, then do a code review as you would with anyone. This is what a good alerting rule can look like:',
        },
      },
      {
        language: 'yaml',
        code: `groups:
  - name: checkout
    rules:
      - alert: CheckoutHighErrorRate
        expr: |
          sum(rate(http_requests_total{job="checkout", status=~"5.."}[5m]))
            / sum(rate(http_requests_total{job="checkout"}[5m])) > 0.02
        for: 10m
        labels:
          severity: page
        annotations:
          summary: "{{ $value | humanizePercentage }} of checkout requests fail"
          runbook_url: https://example.com/runbooks/checkout-errors`,
        caption: {
          it: 'Rule per Prometheus: threshold, durata e nomi delle metrics sono un esempio',
          en: 'A Prometheus rule: threshold, duration and metric names are an example',
        },
      },
      {
        text: {
          it: 'La rule parte da un sintomo che l’utente sente, aspetta dieci minuti prima di mandare l’alert e indica il runbook da seguire. Quello che l’AI non può sapere è se il 2% di errori sia un disastro o un normale lunedì: la threshold la decide chi conosce il prodotto. E prima di fidarti, provoca l’errore in staging e verifica che l’alert ti arrivi davvero. Un alert che non hai mai visto scattare rischia di essere solo lavoro inutile.',
          en: 'The rule starts from a symptom users feel, waits ten minutes before sending the alert and points to the runbook to follow. What AI cannot know is whether 2% of errors is a disaster or a normal Monday: the threshold is up to someone who knows the product. And before you trust it, cause the error in staging and check that the alert really reaches you. An alert you have never seen fire may well be wasted work.',
        },
      },
      {
        text: {
          it: 'Non tutto però va generato. Per raccogliere e mostrare i dati esistono tool affidabili, open source o managed, con documentazione, aggiornamenti e bug che qualcuno ha già pagato al posto tuo. In cambio accetti un costo e un po’ di lock-in, che puoi ridurre se l’instrumentation resta indipendente dal vendor, come con [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/). La divisione che ne esce è semplice: i tool fanno il lavoro di tutti i giorni, l’AI ti aiuta a configurarli.',
          en: 'Not everything has to be generated, though. To collect and display the data there are reliable tools, open source or managed, with documentation, updates and bugs somebody else has already paid for. In return you accept a cost and some lock-in, which you can reduce by keeping the instrumentation independent of the vendor, as with [OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/). The split that comes out of it is simple: the tools do the everyday work, AI helps you configure them.',
        },
      },
      {
        text: {
          it: 'Fin qui, però, hai protetto un solo progetto. Perché la lezione valga anche per gli altri, metti il risultato nel template da cui partono e nella Definition of Done, così nessuno deve ricordarsi di chiederlo. E a ogni incident aggiorna il template insieme al codice, altrimenti tra un anno sarà un reperto con un README molto convinto.',
          en: 'So far, though, you have protected a single project. For the lesson to hold for the others too, put the result in the template they start from and in the Definition of Done, so that nobody has to remember to ask for it. And with every incident update the template along with the code, or a year from now it will be an artefact with a very confident README.',
        },
      },
      {
        heading: {
          it: 'Racconta la storia, poi ascolta',
          en: 'Tell the story, then listen',
        },
        text: {
          it: 'Un template trasmette le regole, ma non il motivo per cui esistono. Chi è arrivato dopo quel bug trova un runbook obbligatorio e vede burocrazia. Allora raccontagli l’incident, ipotesi sbagliate comprese, e poi faglielo rivivere. In Google gli SRE usano il [role playing](https://sre.google/sre-book/accelerating-sre-on-call/): qualcuno annuncia un alert, gli altri dicono cosa guarderebbero e perché. Il tuo vecchio bug è un copione perfetto. Tu conosci già il finale, quindi il tuo esercizio è stare zitto.',
          en: 'A template passes on the rules, but not the reason they exist. Whoever joined after that bug finds a mandatory runbook and sees bureaucracy. So tell them about the incident, wrong theories included, and then let them live through it. SREs at Google use [role playing](https://sre.google/sre-book/accelerating-sre-on-call/): someone announces an alert, the others say what they would look at and why. Your old bug is a perfect script. You already know the ending, so your exercise is to keep quiet.',
        },
      },
      {
        text: {
          it: 'Stando zitto ti accorgi che la lezione va anche nell’altra direzione. Chi ha una mente più giovane non sa ancora che “si è sempre fatto così”, e fa la domanda che tu hai smesso di farti. A volte propone un tool che non hai mai aperto. Fattelo spiegare: per mezz’ora il junior sei tu, e quello che impari finisce nel prossimo giro di studio.',
          en: 'Keeping quiet, you notice that the lesson goes the other way too. A younger mind does not know yet that “we have always done it this way”, and asks the question you stopped asking. Sometimes it suggests a tool you have never opened. Have it explained to you: for half an hour you are the junior, and what you learn goes into your next round of study.',
        },
      },
      {
        heading: {
          it: 'Fermati prima di monitorare tutto',
          en: 'Stop before you monitor everything',
        },
        text: {
          it: 'In tutto questo entusiasmo c’è un rischio: dopo un brutto bug viene voglia di mettere un alert su qualsiasi cosa si muova. Dura due settimane, poi il canale finisce in mute e il prossimo problema vero arriva lì, in mezzo agli altri. Tieni solo gli alert a cui segue un’azione, e lascia il resto nelle dashboard.',
          en: 'All this enthusiasm carries a risk: after a bad bug you want to put an alert on anything that moves. It lasts two weeks, then the channel gets muted and the next real problem lands there, in the middle of the others. Keep only the alerts that call for an action, and leave the rest to the dashboards.',
        },
      },
      {
        text: {
          it: 'Il monitoring non eviterà tutti i bug, e il prossimo arriverà comunque. La differenza è che lo vedrai prima, saprai dove guardare e accanto a te ci sarà qualcuno che sa farlo quanto te. Le ore di debug le hai già pagate: tanto vale portarsi a casa quello che hai comprato.',
          en: 'Monitoring will not prevent every bug, and the next one will come anyway. The difference is that you will see it sooner, you will know where to look, and next to you there will be someone who can do it as well as you. You have already paid for those hours of debugging: you may as well take home what you bought.',
        },
      },
    ],
  },
  {
    id: 'mentoring-secondo-flop',
    date: '2026-12-24',
    draft: false,
    title: {
      it: 'Il mentoring secondo Flop',
      en: 'Mentoring, the Flop way',
    },
    excerpt: {
      it: 'Un cartone per bambini applica quasi tutto quello che i libri di coaching provano a insegnare.',
      en: 'A cartoon for toddlers applies almost everything coaching books try to teach.',
    },
    tag: same('mentorship'),
    minutes: 5,
    images: [
      {
        src: '/images/mentoring-secondo-flop/riunione.webp',
        alt: {
          it: 'Un team tecnico seduto al tavolo di una sala riunioni, davanti a una lavagna piena di post-it. Tutti guardano un piccolo gufo di lana blu, con occhiali e sciarpa, in piedi sul tavolo.',
          en: 'A tech team around a meeting room table, in front of a board full of sticky notes. Everyone is looking at a small blue woollen owl with glasses and a scarf, standing on the table.',
        },
        label: {
          title: {
            it: 'Il più piccolo della stanza',
            en: 'The smallest one in the room',
          },
          summary: {
            it: 'E nessuno sta guardando il laptop',
            en: 'And nobody is looking at a laptop',
          },
          facts: [
            {
              it: 'Scena in grafica 3D, dipinta come un olio su tela',
              en: 'Scene in 3D graphics, painted like an oil on canvas',
            },
          ],
          text: {
            it: 'Sprint 12, sala riunioni. La lavagna è piena di post-it, i laptop sono chiusi e tutti si sono girati verso il mentor, che è un gufo di lana con occhiali e sciarpa. Non sta a capotavola per grado: è salito sul tavolo perché altrimenti non lo vedeva nessuno. Con un’ala tiene un solo post-it, con l’altra indica la board. La luce cade su di lui, ma il lavoro lo spostano in Done gli altri.',
            en: 'Sprint 12, meeting room. The board is full of sticky notes, the laptops are closed and everyone has turned to the mentor, a woollen owl with glasses and a scarf. He is not at the head of the table by rank: he climbed on it because nobody could see him otherwise. One wing holds a single sticky note, the other points at the board. The light falls on him, but it is the others who move the work to Done.',
          },
        },
      },
    ],
    body: [
      {
        text: {
          it: 'Con mio figlio ormai guardo cartoni di qualsiasi tipo. Di solito è il momento in cui il cervello va in idle: colori, pupazzi, una sigla che ti segue fino al daily del giorno dopo.',
          en: 'These days I watch every kind of cartoon with my son. It is usually when the brain goes idle: colours, puppets, a theme tune that follows you into the next day’s daily.',
        },
      },
      {
        text: {
          it: 'Poi è arrivato *Bing* e mi si è accesa una lampadina. Bing è un coniglietto che ogni giorno combina qualcosa. Flop è il pupazzo che si prende cura di lui, ed è più piccolo di lui. Guardandolo mi è tornato in mente quasi tutto quello che avevo studiato nei libri di coaching e mentorship. Flop quelle regole le applica praticamente tutte, in pochi minuti a puntata e senza una sola slide.',
          en: 'Then *Bing* came along and a light bulb went on. Bing is a little rabbit who gets something wrong every day. Flop is the puppet who looks after him, and he is the smaller of the two. Watching him brought back almost everything I had studied in books on coaching and mentorship. Flop applies practically all of those rules, in a few minutes per episode and without a single slide.',
        },
      },
      {
        heading: {
          it: 'Parti da quello che funziona ancora',
          en: 'Start from what still works',
        },
        text: {
          it: 'La prima regola la applica quando qualcosa si rompe, cioè nel momento in cui noi la dimentichiamo. In una puntata Bing rompe il telefono di Flop. Ci resta male, come chiunque abbia rotto qualcosa di non suo. Flop non lo sgrida: gli mostra che il telefono funziona ancora, anche con lo schermo crepato.',
          en: 'He applies the first rule when something breaks, which is exactly when we forget it. In one episode Bing breaks Flop’s phone. He feels awful, like anyone who has broken something that was not theirs. Flop does not tell him off: he shows him that the phone still works, cracked screen and all.',
        },
      },
      {
        text: {
          it: 'Adesso metti al posto del telefono una migration andata storta il venerdì pomeriggio. Chi l’ha lanciata lo sa già, e di solito è la persona più silenziosa della call. Chiedere “chi è stato?” serve solo a trovare qualcuno che la prossima volta ti avviserà più tardi. Chiedi cosa è ancora in piedi, rimettete in sicurezza il resto, poi fate un post-mortem blameless. Il nome dell’autore è già nel `git log`, non serve leggerlo ad alta voce.',
          en: 'Now swap the phone for a migration gone wrong on a Friday afternoon. Whoever launched it already knows, and is usually the quietest person on the call. Asking “who did this?” only gets you someone who will tell you later next time. Ask what is still standing, make the rest safe together, then run a blameless post-mortem. The author’s name is already in the `git log`, there is no need to read it out loud.',
        },
      },
      {
        heading: { it: 'Lascia la tastiera', en: 'Let go of the keyboard' },
        text: {
          it: 'Passata l’emergenza arriva la tentazione opposta: visto che sai come si fa, finisci tu. Flop non ci casca. Un’altra volta Bing ha un cerotto fatto con il nastro adesivo, e toglierlo fa male. Basterebbe strapparlo per chiudere il ticket in un secondo. Flop invece si inventa un gioco, così Bing riesce a toglierselo da solo.',
          en: 'Once the emergency is over, the opposite temptation arrives: you know how it is done, so you finish it yourself. Flop does not fall for it. Another time Bing has a plaster made of sticky tape, and taking it off hurts. Ripping it off would close the ticket in a second. Flop makes up a game instead, so that Bing can take it off himself.',
        },
      },
      {
        text: {
          it: 'In pair programming quel cerotto è il bug che tu hai già visto e chi è accanto a te ancora no. Le mani partono da sole verso la tastiera. Tienile ferme e usa una domanda:',
          en: 'In pair programming, that plaster is the bug you have already spotted and the person next to you has not. Your hands drift towards the keyboard on their own. Keep them still and use a question:',
        },
      },
      {
        items: [
          {
            it: 'Cosa ti aspettavi che succedesse?',
            en: 'What did you expect to happen?',
          },
          { it: 'Cosa hai già provato?', en: 'What have you tried so far?' },
          {
            it: 'Qual è il passo più piccolo che puoi fare adesso?',
            en: 'What is the smallest step you can take now?',
          },
        ],
      },
      {
        text: {
          it: 'Poi aspetta. Dieci secondi di silenzio sembrano un timeout, invece è l’altra persona che sta pensando.',
          en: 'Then wait. Ten seconds of silence feel like a timeout, but it is just the other person thinking.',
        },
      },
      {
        heading: {
          it: 'Chiedi di cosa ha bisogno la rana',
          en: 'Ask what the frog needs',
        },
        text: {
          it: 'Le domande servono anche prima, quando non si è ancora rotto niente. Bing e la sua amica Sula preparano una casa per una rana, dentro un secchio. La rana salta fuori. Flop non dice “ve l’avevo detto”: li aiuta a capire che non avevano pensato abbastanza a cosa serve a una rana.',
          en: 'Questions help earlier too, when nothing has broken yet. Bing and his friend Sula make a home for a frog, inside a bucket. The frog hops out. Flop does not say “I told you so”: he helps them see that they had not thought enough about what a frog needs.',
        },
      },
      {
        text: {
          it: 'Tutti abbiamo visto un secchio del genere andare in produzione. Clean Architecture, test verdi, e l’utente che salta fuori al primo click. In quel momento un mentor può correggere la soluzione, oppure riportare il team alla domanda che mancava. Il fix sistema quel secchio. La domanda serve anche per il prossimo.',
          en: 'We have all seen a bucket like that go to production. Clean architecture, green tests, and a user who hops out at the first click. At that point a mentor can fix the solution, or take the team back to the question nobody asked. The fix repairs that bucket. The question helps with the next one too.',
        },
      },
      {
        text: {
          it: 'Trovata la domanda giusta, bisogna ancora sapere da dove cominciare, e pure per questo Flop ha un metodo. All’ora di dormire usa un orologio diviso a spicchi: ogni spicchio è una cosa da fare, una dopo l’altra. Bing guarda e sa a che punto è. È una Kanban board con il WIP limit a uno, e la rispettano pure.',
          en: 'Once you have the right question, you still need to know where to begin, and Flop has a method for that too. At bedtime he uses a clock divided into slices: each slice is one thing to do, one after the other. Bing looks at it and knows where he is. It is a Kanban board with a WIP limit of one, and they even stick to it.',
        },
      },
      {
        text: {
          it: 'Lo stesso orologio serve a chi è appena entrato nel team, che non ha bisogno di sentirsi dire “tranquillo, è tutto su Confluence”. Gli servono un primo passo chiaro, uno successivo già in vista e qualcuno di calmo a cui chiedere. Dividi il lavoro in pezzi che si possono finire, mettili sulla board e lascia che sia l’altra persona a spostarli in Done.',
          en: 'The same clock helps someone who has just joined the team, who does not need to hear “don’t worry, it’s all on Confluence”. They need a clear first step, the next one already in sight and someone calm to ask. Split the work into pieces that can be finished, put them on the board, and let the other person be the one who moves them to Done.',
        },
      },
      {
        heading: { it: 'Restituisci il merito', en: 'Give the credit back' },
        text: {
          it: 'Quando quel lavoro arriva in Done, resta da dire di chi è. Su questo Flop non ha dubbi: ogni puntata si chiude con la stessa frase, che riprende quello che Bing ha imparato: “è una cosa da Bing”. Di Bing, anche se senza Flop sarebbe finita diversamente.',
          en: 'When that work reaches Done, it remains to be said whose it is. Flop has no doubts about it: every episode ends with the same line, about whatever Bing has just learned: “it’s a Bing thing”. It is Bing’s, even if without Flop it would have ended differently.',
        },
      },
      {
        text: {
          it: 'Alla prossima demo fai presentare chi ha fatto il lavoro. Se ti chiedono qualcosa a cui quella persona sa rispondere, passa la parola. Il tuo contributo non comparirà nelle note della riunione, e per un mentor è una buona metrica.',
          en: 'At the next demo, let the person who did the work present it. If you get a question they can answer, pass it on. Your contribution will not make it into the meeting notes, and for a mentor that is a good metric.',
        },
      },
      {
        heading: { it: 'Dove Flop bara', en: 'Where Flop cheats' },
        text: {
          it: 'Raccontato così sembra facile, ma Flop gioca con le regole a suo favore: ha un solo Bing, nessuna roadmap e nessuno che gli chieda una stima. Tu hai una release, tre persone da seguire e un calendario che sembra Tetris. Con la produzione ferma la tastiera la prendi, ed è giusto così. Però il giorno dopo torna su quel problema insieme a chi era con te, altrimenti hai risolto un incident e perso una lezione.',
          en: 'Told this way it sounds easy, but Flop plays with the rules on his side: he has only one Bing, no roadmap and nobody asking him for an estimate. You have a release, three people to look after and a calendar that looks like Tetris. When production is down you take the keyboard, and rightly so. But the day after, go back to that problem with whoever was there with you, or you have solved an incident and lost a lesson.',
        },
      },
      {
        text: {
          it: 'C’è poi una differenza più ovvia: i colleghi non sono bambini. Quello che vale anche per loro è il modo: calma, fiducia e un passo indietro al momento giusto. I libri lo spiegano in trecento pagine. Un pupazzo lo fa tutti i giorni, prima di cena.',
          en: 'Then there is a more obvious difference: colleagues are not children. What does carry over is the manner: calm, trust, and a step back at the right moment. Books explain it in three hundred pages. A puppet does it every day, before dinner.',
        },
      },
      {
        text: {
          it: 'Aiutare qualcuno a farcela, e poi farsi da parte. È una cosa da Flop. Ma potrebbe diventare la tua.',
          en: 'Helping someone make it, then stepping aside. It’s a Flop thing. But it could become yours.',
        },
      },
      {
        text: {
          it: 'Le puntate citate sono nell’[elenco degli episodi di Bing](https://en.wikipedia.org/wiki/List_of_Bing_episodes) (“Mobile Phone”, “Plasters”, “Frog”). L’orologio a spicchi e il senso della frase finale sono raccontati nel [commento di Chiara Falco per AIPPI](https://www.aippiweb.it/visti-e-rivisti/e-una-cosa-da-bing-commento-di-chiara-falco).',
          en: 'The episodes mentioned are in the [list of Bing episodes](https://en.wikipedia.org/wiki/List_of_Bing_episodes) (“Mobile Phone”, “Plasters”, “Frog”). The clock with slices and the meaning of the closing line come from [Chiara Falco’s commentary for AIPPI](https://www.aippiweb.it/visti-e-rivisti/e-una-cosa-da-bing-commento-di-chiara-falco), in Italian.',
        },
      },
    ],
  },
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
    minutes: 4,
    images: [
      {
        src: '/images/fretboard-sistema-operativo/manico-nel-pc.webp',
        alt: {
          it: 'Vecchia fotografia seppia, graffiata e con le pieghe: un PC aperto visto dall’alto, con il manico di una chitarra al posto della scheda video, tra ventola, RAM, hard disk e cavi.',
          en: 'An old sepia photograph, scratched and creased: an open PC seen from above, with a guitar neck where the graphics card should be, among a fan, RAM, a hard disk and cables.',
        },
        label: {
          title: { it: 'Hardware compatibile', en: 'Compatible hardware' },
          summary: {
            it: 'Sei corde, uno slot, nessun driver',
            en: 'Six strings, one slot, no drivers',
          },
          facts: [
            {
              it: 'Scena in grafica 3D, stampata come una foto degli anni Sessanta',
              en: 'Scene in 3D graphics, printed like a photograph from the Sixties',
            },
            {
              it: 'Viraggio seppia, con graffi, pieghe e un angolo perso',
              en: 'Sepia toned, with scratches, creases and a missing corner',
            },
          ],
          text: {
            it: 'La foto è di un’epoca in cui un PC così non esisteva ancora, quindi qualcuno ha mentito, o la foto o il PC. Dentro il case, al posto della scheda video, c’è il manico di una chitarra. I cavi arrivano alle meccaniche, le corde finiscono nello slot. È passata di tasca in tasca per anni, e si vede. Nessuno ha mai scritto sul retro se si è acceso.',
            en: 'The photo comes from a time when a PC like this did not exist, so somebody is lying, either the photo or the PC. Inside the case, where the graphics card should be, there is a guitar neck. The cables reach the tuners, the strings end in the slot. It spent years going from pocket to pocket, and it shows. Nobody ever wrote on the back whether it booted.',
          },
        },
      },
    ],
    body: [
      {
        text: {
          it: 'Quasi tutti iniziano a suonare la chitarra come si inizia a programmare: copiando snippet. Un accordo da un video, una scala da un PDF, il riff che fanno tutti nei negozi di strumenti. Funziona, finché non devi scrivere qualcosa di tuo.',
          en: 'Almost everyone starts playing the guitar the way you start programming: by copying snippets. A chord from a video, a scale from a PDF, the riff everybody plays in music shops. It works, until you need to write something of your own.',
        },
      },
      {
        text: {
          it: '*Fretboard Logic SE* di Bill Edwards parte da una domanda che di solito nessuno fa: perché la chitarra è accordata proprio così? La risposta mi ha fatto vedere lo strumento come qualcosa che conosco bene. L’accordatura è il *sistema operativo*, i pattern sono la libreria, le canzoni sono il software.',
          en: '*Fretboard Logic SE* by Bill Edwards starts from a question people rarely ask: why is the guitar tuned exactly this way? The answer made me see the instrument as something I know well. The tuning is the *operating system*, the patterns are the library, the songs are the software.',
        },
      },
      {
        heading: {
          it: 'Leggi la documentazione dell’accordatura',
          en: 'Read the docs of the tuning',
        },
        text: {
          it: 'Per vedere se l’idea regge conviene partire dal basso. Legno e corde sono l’hardware, e da soli non dicono dove stanno le note: lo decide l’accordatura. Mi, La, Re, Sol, Si, Mi: tutti intervalli di quarta, tranne quello tra Sol e Si, che è una terza maggiore.',
          en: 'To see whether the idea holds, it is best to start from the bottom. Wood and strings are the hardware, and on their own they do not say where the notes are: the tuning does. E, A, D, G, B, E: all fourths, except the step between G and B, which is a major third.',
        },
      },
      {
        text: {
          it: 'Quella terza, la prima volta, sembra il classico workaround lasciato lì da qualcuno che poi ha cambiato azienda. Invece è una scelta di design: è lei che tiene gli accordi sotto le dita. Prima di chiamare bug una stranezza, chiediti quale problema risolve. Vale per la chitarra e per il codice che hai ereditato.',
          en: 'At first that third looks like the classic workaround left there by someone who has since changed jobs. It is a design choice instead: it is what keeps chords under your fingers. Before you call an oddity a bug, ask which problem it solves. That goes for the guitar and for the code you inherited.',
        },
      },
      {
        heading: {
          it: 'Impara cinque forme, non cento accordi',
          en: 'Learn five shapes, not a hundred chords',
        },
        text: {
          it: 'Il problema che risolve si vede appena provi a suonare un accordo. Da quell’accordatura escono cinque forme di accordo maggiore: Do, La, Sol, Mi, Re, in inglese *CAGED*. Si incastrano una nell’altra, sempre nello stesso ordine, e coprono tutta la fretboard. Poi il giro ricomincia. È una API con cinque metodi e nessuna breaking change da secoli.',
          en: 'You see the problem it solves as soon as you try to play a chord. That tuning gives you five major chord shapes: C, A, G, E, D, hence *CAGED*. They fit into one another, always in the same order, and cover the whole fretboard. Then the cycle starts again. It is an API with five methods and no breaking changes in centuries.',
        },
      },
      {
        text: {
          it: 'Come ogni API, va chiamata nel modo giusto. Un accordo aperto è un valore hardcoded: vale solo lì, in fondo al manico. Con il barré la stessa forma diventa una funzione, e il tasto è il parametro:',
          en: 'Like any API, it has to be called the right way. An open chord is a hardcoded value: it only works there, at the end of the neck. With a barre the same shape becomes a function, and the fret is its parameter:',
        },
      },
      {
        language: 'typescript',
        code: `const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const TUNING = [4, 9, 2, 7, 11, 4]; // E A D G B E
const E_SHAPE = [0, 2, 2, 1, 0, 0]; // frets, from the lowest string

const play = (shape: number[], barre = 0) =>
  shape.map((fret, string) => NOTES[(TUNING[string] + fret + barre) % 12]);

play(E_SHAPE); // E B E G# B E, E major
play(E_SHAPE, 1); // F C F A C F, F major
play(E_SHAPE, 3); // G D G B D G, G major`,
        caption: {
          it: 'Una forma sola, tutte le tonalità',
          en: 'One shape, every key',
        },
      },
      {
        text: {
          it: 'Cambiare tonalità vuol dire *passare un argomento diverso*. Il Fa con il barré resta il punto in cui molti aprono una issue contro la propria mano sinistra, ma almeno sai che la logica è giusta.',
          en: 'Changing key means *passing a different argument*. The F barre chord is still where many people open an issue against their own left hand, but at least you know the logic is right.',
        },
      },
      {
        text: {
          it: 'Una volta che la forma è una funzione, puoi riusarla per tutto il resto. Sopra le cinque forme si appoggiano arpeggi e scale, e condividono la stessa struttura. L’accordo sono le note suonate insieme, l’arpeggio le stesse note una alla volta, la scala riempie gli spazi in mezzo. Moduli piccoli, una responsabilità ciascuno, facili da comporre. È Clean Code, con i calli sulle dita.',
          en: 'Once the shape is a function, you can reuse it for everything else. Arpeggios and scales rest on top of the five shapes and share the same structure. A chord is the notes played together, an arpeggio the same notes one at a time, a scale fills the gaps in between. Small modules, one responsibility each, easy to compose. It is Clean Code, with calluses.',
        },
      },
      {
        text: {
          it: 'Per questo, quando studi una scala nuova, cerca prima la forma che c’è sotto. Se la trovi, stai estendendo una classe che conosci già. Se non la trovi, stai imparando a memoria un’altra password.',
          en: 'So when you study a new scale, look for the shape underneath first. If you find it, you are extending a class you already know. If you do not, you are memorizing one more password.',
        },
      },
      {
        heading: {
          it: 'Scrivi software, cioè canzoni',
          en: 'Write software, meaning songs',
        },
        text: {
          it: 'Fin qui hai il sistema operativo e la libreria, manca il software. Una canzone è un’applicazione: prende i pattern dalla libreria, li mette in ordine e ci aggiunge la sua logica. Per questo tante canzoni usano gli stessi giri di accordi, come tanti prodotti usano gli stessi design pattern. Nessuno ha mai lasciato un concerto perché il ritornello aveva una dependency in comune con un altro. Conta *come lo metti insieme*.',
          en: 'So far you have the operating system and the library, and the software is missing. A song is an application: it takes patterns from the library, puts them in order and adds its own logic. That is why so many songs share the same chord progressions, just as many products share the same design patterns. Nobody has ever walked out of a concert because the chorus had dependencies in common with another one. What counts is *how you put it together*.',
        },
      },
      {
        text: {
          it: 'E se quello che vuoi scrivere sta scomodo sotto le dita, puoi anche cambiare sistema operativo. Con un’accordatura aperta, per esempio in *open G*, le vecchie forme non girano più, però passaggi che prima erano faticosi diventano semplici. È una migration: prima di farla, controlla cosa smette di funzionare.',
          en: 'And if what you want to write sits awkwardly under your fingers, you can change the operating system too. With an open tuning, *open G* for example, the old shapes no longer run, but passages that used to be hard work become simple. It is a migration: check what stops working before you start.',
        },
      },
      {
        heading: {
          it: 'Dove l’analogia va in crash',
          en: 'Where the analogy crashes',
        },
        text: {
          it: 'Fino a questo punto l’analogia regge, poi arriva il momento di suonare davanti a qualcuno. Un programma corretto fa sempre la stessa cosa, ed è un pregio. Una canzone suonata sempre uguale è una suoneria. Puoi avere tutti i pattern giusti e suonare qualcosa che compila ma non dice niente: tempo, dinamica e intenzione non stanno in nessuna libreria.',
          en: 'Up to this point the analogy holds, then comes the moment to play in front of someone. A correct program always does the same thing, and that is a virtue. A song always played the same way is a ringtone. You can have all the right patterns and play something that compiles but says nothing: timing, dynamics and intention are not in any library.',
        },
      },
      {
        text: {
          it: 'Conoscere il sistema serve proprio ad arrivare lì: a smettere di pensare a dove mettere le dita e iniziare a pensare a cosa vuoi dire. Quella parte non ha documentazione.',
          en: 'Knowing the system is how you get there: you stop thinking about where to put your fingers and start thinking about what you want to say. That part has no documentation.',
        },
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
        text: {
          it: 'Lunedì mattina. C’è un nuovo progetto, un brief vago, due stakeholder con priorità diverse e un sospetto: che si finisca a scrivere codice prima di aver capito cosa scrivere.',
          en: 'Monday morning. There is a new project, a vague brief, two stakeholders with different priorities and a suspicion: that we will end up writing code before understanding what to write.',
        },
      },
      {
        text: {
          it: 'Negli anni ho ridotto questo rischio con un’unica abitudine: prima di disegnare, prima di stimare, prima di tutto, scrivo un *solution brief* di una pagina. Una pagina sola, sempre con la stessa struttura.',
          en: 'Over the years I have reduced this risk with a single habit: before drawing, before estimating, before anything else, I write a one-page *solution brief*. Just one page, always with the same structure.',
        },
      },
      {
        heading: { it: 'Le sei sezioni che uso', en: 'The six sections I use' },
        text: {
          it: 'Problema. Vincoli. Opzioni considerate. Decisione. Conseguenze. Cose che restano aperte. Sembra banale, ma costringe a fare ordine: ogni sezione che non riesco a riempire è una zona grigia, e le zone grigie sono i futuri bug.',
          en: 'Problem. Constraints. Options considered. Decision. Consequences. What is still open. It sounds trivial, but it forces you to tidy up: every section I cannot fill in is a grey area, and grey areas are future bugs.',
        },
      },
      {
        text: {
          it: 'La parte che funziona meglio è "opzioni considerate". Documentare almeno tre alternative — anche solo per scartarle — fa due cose: aiuta chi legge in futuro, e aiuta me adesso a non innamorarmi della prima idea.',
          en: 'The part that works best is "options considered". Documenting at least three alternatives, even just to rule them out, does two things: it helps whoever reads it in the future, and it helps me now not to fall in love with the first idea.',
        },
      },
      {
        heading: {
          it: 'Cosa cambia con il tempo',
          en: 'What changes over time',
        },
        text: {
          it: 'I brief più vecchi che rileggo oggi mi imbarazzano un po’. Sono pieni di certezze. Quelli più recenti sono più cauti, più "questo è ciò che penso oggi, sapendo questo". Trovo che sia il segno migliore di crescita: non saper di più, ma *sapere di sapere meno*.',
          en: 'The oldest briefs I reread today embarrass me a little. They are full of certainties. The more recent ones are more cautious, more "this is what I think today, knowing this". I find it the best sign of growth: not knowing more, but *knowing that you know less*.',
        },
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
        text: {
          it: 'Sto leggendo *AI Engineering* di Chip Huyen e mi sta cambiando il modo in cui penso ai sistemi LLM in produzione. Ho preso appunti — qui i tre passaggi che mi hanno colpito di più nei primi capitoli.',
          en: 'I am reading *AI Engineering* by Chip Huyen and it is changing how I think about LLM systems in production. I took notes: here are the three passages that struck me most in the first chapters.',
        },
      },
      {
        heading: {
          it: 'Evaluation prima di tutto',
          en: 'Evaluation comes first',
        },
        text: {
          it: 'La metrica viene prima del modello. Sembra ovvio, ma nella pratica costruiamo prima e misuriamo dopo. Huyen ribalta l’ordine: cosa significa per il tuo prodotto "questa risposta è buona"? Se non sai rispondere, non hai un sistema da valutare, hai una demo.',
          en: 'The metric comes before the model. It sounds obvious, but in practice we build first and measure later. Huyen reverses the order: what does "this answer is good" mean for your product? If you cannot tell, you do not have a system to evaluate, you have a demo.',
        },
      },
      {
        heading: {
          it: 'Costi come vincolo di design',
          en: 'Costs as a design constraint',
        },
        text: {
          it: 'I costi non sono un fastidio operativo, sono un vincolo architetturale. Cambiano cosa puoi e cosa non puoi fare, e devono entrare nelle decisioni di design dal giorno zero.',
          en: 'Costs are not an operational nuisance, they are an architectural constraint. They change what you can and cannot do, and they have to be part of design decisions from day zero.',
        },
      },
      {
        heading: {
          it: 'Guardrails non sono "filtri"',
          en: 'Guardrails are not "filters"',
        },
        text: {
          it: 'L’idea di guardrail come componente di sistema, con il suo proprio modello di evaluation e il suo SLO, è stata la cosa più nuova per me. Ho passato troppo tempo a pensare ai guardrail come a una regex più sofisticata.',
          en: 'The idea of the guardrail as a system component, with its own evaluation model and its own SLO, was the newest thing for me. I spent too long thinking of guardrails as a more sophisticated regex.',
        },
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
    body: [
      {
        text: {
          it: 'Tutti dicono di "fare DDD". Pochi mi sanno spiegare cosa intendono. Dopo qualche anno passato a tradurre il Blue Book in codice vero, ho capito che il valore di DDD non è nella tassonomia (entity, value object, aggregate root) ma in *una sola idea politica*: il bounded context.',
          en: 'Everyone says they "do DDD". Few can explain to me what they mean. After a few years spent turning the Blue Book into real code, I understood that the value of DDD is not in the taxonomy (entity, value object, aggregate root) but in *a single political idea*: the bounded context.',
        },
      },
      {
        heading: {
          it: 'Bounded context come confine organizzativo',
          en: 'The bounded context as an organizational boundary',
        },
        text: {
          it: 'Definire un bounded context significa stabilire chi parla con chi, chi decide cosa, e *quale linguaggio* vince in caso di ambiguità. È più una conversazione di product/management che un esercizio di modellazione.',
          en: 'Defining a bounded context means settling who talks to whom, who decides what, and *which language* wins when there is ambiguity. It is more of a product/management conversation than a modelling exercise.',
        },
      },
      {
        heading: {
          it: 'Lo strumento più sottovalutato: il context map',
          en: 'The most underrated tool: the context map',
        },
        text: {
          it: 'Il context map è la mappa politica del sistema. Mostra le relazioni di potere tra context — chi è upstream, chi è downstream, chi accetta il modello dell’altro e chi no. La uso in ogni discussione di architettura.',
          en: 'The context map is the political map of the system. It shows the power relations between contexts: who is upstream, who is downstream, who accepts the other’s model and who does not. I use it in every architecture discussion.',
        },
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
        text: {
          it: 'Gioco a rugby da quindici anni. Faccio code review da dieci. Le tre cose che ho imparato in campo e che porto al lavoro ogni settimana.',
          en: 'I have been playing rugby for fifteen years. I have been doing code review for ten. These are the three things I learned on the pitch and bring to work every week.',
        },
      },
      {
        heading: {
          it: '1. Il pallone è del gruppo',
          en: '1. The ball belongs to the group',
        },
        text: {
          it: 'Nessuno tiene il pallone più del necessario. Se lo tieni troppo, vieni placcato. Vale anche per il codice: tenersi un branch aperto per giorni è un placcaggio garantito.',
          en: 'Nobody keeps the ball longer than needed. Hold it too long and you get tackled. The same goes for code: keeping a branch open for days is a guaranteed tackle.',
        },
      },
      {
        heading: { it: '2. Si parla in difesa', en: '2. In defence you talk' },
        text: {
          it: 'In difesa, chi tace lascia un buco. Ogni placcaggio è preceduto da una chiamata. Lo stesso vale nelle review: il commento più utile è quello detto, non quello scritto in un blocco di linee con tre thread.',
          en: 'In defence, whoever stays silent leaves a gap. Every tackle is preceded by a call. The same goes for reviews: the most useful comment is the one you say, not the one you write on a block of lines with three threads.',
        },
      },
      {
        heading: { it: '3. Si vince in 15', en: '3. You win as fifteen' },
        text: {
          it: 'Non c’è un MVP del rugby. La squadra che vince è quella che si copre meglio i buchi. Il codice migliore è quello che chiunque del team può modificare la mattina dopo.',
          en: 'There is no MVP in rugby. The team that wins is the one that covers its gaps best. The best code is the code that anyone on the team can change the morning after.',
        },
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
        text: {
          it: 'Ho scritto tre service interni in Go nell’ultimo anno. Riassumo qui dove ha brillato e dove ha scottato, sapendo che la mia intuizione iniziale ("Go è un default sicuro") era troppo ottimistica.',
          en: 'I wrote three internal services in Go in the last year. Here is where it shone and where it burned, knowing that my initial intuition ("Go is a safe default") was too optimistic.',
        },
      },
      {
        heading: { it: 'Dove brilla', en: 'Where it shines' },
        text: {
          it: 'Servizi piccoli, con I/O semplice, dove il deploy come single binary è un valore reale. Latency prevedibile, footprint ridotto, ottimo onboarding per chi viene da altri stack.',
          en: 'Small services with simple I/O, where deploying a single binary has real value. Predictable latency, small footprint, excellent onboarding for people coming from other stacks.',
        },
      },
      {
        heading: { it: 'Dove scotta', en: 'Where it burns' },
        text: {
          it: 'Rich domain model. Scrivere DDD pesante in Go significa combattere il linguaggio. Anche la parte di error handling, dopo un certo livello di nesting, smette di essere "esplicita" e diventa solo verbosa.',
          en: 'Rich domain models. Writing heavy DDD in Go means fighting the language. Error handling too, past a certain level of nesting, stops being "explicit" and just becomes verbose.',
        },
      },
      {
        language: 'go',
        code: `func (s *Service) Ship(ctx context.Context, id OrderID) error {
	order, err := s.orders.Find(ctx, id)
	if err != nil {
		return fmt.Errorf("find order %s: %w", id, err)
	}
	if err := order.Ship(s.clock.Now()); err != nil {
		return fmt.Errorf("ship order %s: %w", id, err)
	}
	return s.orders.Save(ctx, order)
}`,
        caption: {
          it: 'Tre passaggi, due `if err != nil`',
          en: 'Three steps, two `if err != nil`',
        },
      },
      {
        text: {
          it: 'Un punto di partenza per ridurre il rumore è [Errors are values](https://go.dev/blog/errors-are-values), sul blog di Go.',
          en: 'A good start to cut the noise is [Errors are values](https://go.dev/blog/errors-are-values), on the Go blog.',
        },
      },
      {
        heading: {
          it: 'Quando lo userei ancora',
          en: 'When I would use it again',
        },
        items: [
          same('CLI'),
          {
            it: 'service di edge molto puntuali',
            en: 'very focused edge services',
          },
          same('tooling'),
        ],
      },
      {
        text: {
          it: 'Per il core di prodotto preferisco linguaggi con tipi più espressivi.',
          en: 'For the product core I prefer languages with more expressive types.',
        },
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
        text: {
          it: 'Cinque anni dopo la prima lettura, ho rimesso le mani su *Designing Data-Intensive Applications*. Cosa rileggerei prima oggi, e cosa salterei.',
          en: 'Five years after my first read, I went back to *Designing Data-Intensive Applications*. What I would reread first today, and what I would skip.',
        },
      },
      {
        heading: {
          it: 'Capitoli che invecchiano benissimo',
          en: 'Chapters that age very well',
        },
        text: {
          it: 'Tutto il blocco su replication e consistency. Il capitolo sui log come astrazione fondamentale. La parte su batch vs stream processing è ancora il modo migliore di spiegarli a un junior.',
          en: 'The whole block on replication and consistency. The chapter on logs as a fundamental abstraction. The part on batch vs stream processing is still the best way to explain them to a junior.',
        },
      },
      {
        heading: {
          it: 'Capitoli che oggi salterei',
          en: 'Chapters I would skip today',
        },
        text: {
          it: 'Le panoramiche su prodotti specifici. Cinque anni dopo le versioni sono cambiate, alcune scelte sono invecchiate diversamente. Il libro funziona meglio come palestra concettuale che come guida ai prodotti.',
          en: 'The overviews of specific products. Five years later the versions have changed, and some choices have aged differently. The book works better as a conceptual gym than as a product guide.',
        },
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
        text: {
          it: 'Faccio mentoring da abbastanza tempo da aver fatto tutti gli errori comuni. Quello che dico ai nuovi mentor — e che vorrei aver sentito io a 28 anni.',
          en: 'I have been mentoring long enough to have made all the common mistakes. This is what I tell new mentors, and what I wish I had heard at 28.',
        },
      },
      {
        heading: {
          it: 'Le domande valgono più dei consigli',
          en: 'Questions are worth more than advice',
        },
        text: {
          it: 'Un consiglio dato troppo presto chiude la conversazione. Una buona domanda la apre. La migliore che conosco è "cosa hai già provato?".',
          en: 'Advice given too early closes the conversation. A good question opens it. The best one I know is "what have you already tried?".',
        },
      },
      {
        heading: {
          it: 'Non sei lì per risolvere',
          en: 'You are not there to solve it',
        },
        text: {
          it: 'Stai lì per restituire a chi hai davanti la sua stessa intelligenza, ma con un po’ più di tempo per pensare. Risolvere il problema è un effetto collaterale.',
          en: 'You are there to give people back their own intelligence, just with a little more time to think. Solving the problem is a side effect.',
        },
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
        text: {
          it: 'Edge runtime, in tre progetti veri: dove ha brillato, dove ha scottato, e cosa farei diverso.',
          en: 'Edge runtimes, in three real projects: where they shone, where they burned, and what I would do differently.',
        },
      },
      {
        heading: { it: 'Dove brilla', en: 'Where they shine' },
        text: {
          it: 'Perceived latency su asset dinamici personalizzati: A/B testing, geo-routing, autenticazione leggera. Tutto ciò che è "decisione veloce, payload piccolo".',
          en: 'Perceived latency on personalized dynamic assets: A/B testing, geo-routing, lightweight authentication. Anything that is "fast decision, small payload".',
        },
      },
      {
        heading: { it: 'Dove scotta', en: 'Where they burn' },
        text: {
          it: 'Tutto ciò che richiede stato. La storia con i database è ancora dolorosa, e ogni caso non banale finisce a ridisegnare l’architettura attorno a vincoli del runtime.',
          en: 'Anything that needs state. The database story is still painful, and every non-trivial case ends up redrawing the architecture around the constraints of the runtime.',
        },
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
        text: {
          it: 'Faccio legno nei weekend. La cosa che mi ha sorpreso è quanto la pialla mi abbia insegnato sulle review.',
          en: 'I work with wood on weekends. What surprised me is how much the hand plane has taught me about reviews.',
        },
      },
      {
        heading: {
          it: 'Si toglie, non si aggiunge',
          en: 'You take away, you do not add',
        },
        text: {
          it: 'Il legno bello è quello a cui hai tolto la cosa giusta. Le review migliori che ho dato sono quelle in cui ho commentato "togli questo", non "aggiungi quello".',
          en: 'Beautiful wood is wood from which you removed the right thing. The best reviews I have given are the ones where I wrote "remove this", not "add that".',
        },
      },
      {
        heading: {
          it: 'Si lavora nella direzione del legno',
          en: 'You work with the grain',
        },
        text: {
          it: 'Se piallaggi controvena, strappi le fibre. Se commenti contro la sensibilità di chi ha scritto il codice, strappi le persone. Direzione e tono contano quanto il contenuto.',
          en: 'If you plane against the grain, you tear the fibres. If you comment against the sensitivity of whoever wrote the code, you tear people. Direction and tone matter as much as content.',
        },
      },
    ],
  },
];
