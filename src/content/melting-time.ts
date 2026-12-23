import type { MuseumLabel } from '../domain/museum-label';

export const MELTING_TIME: MuseumLabel = {
  title: { it: 'Il tempo si scioglie', en: 'Time is melting' },
  summary: {
    it: 'Settimane di lavoro, chieste in minuti',
    en: 'Weeks of work, wanted in minutes',
  },
  facts: [
    {
      it: 'Scena surrealista in grafica 3D, resa come un olio',
      en: 'Surrealist scene in 3D graphics, finished like an oil painting',
    },
  ],
  text: {
    it: 'Quello che prima richiedeva giorni, settimane o mesi, oggi si chiede in poche ore, a volte in minuti. Sullo schermo gli AI agents lavorano senza una piega: il monitor è l’unica cosa rimasta dritta. Intorno cede tutto il resto. La tastiera e il mouse colano dalla scrivania, l’orologio scivola dal muro e chi lavora, sovraccarico, ha preso la sua stessa forma. Le macchine hanno accelerato, le persone no.',
    en: 'What used to take days, weeks or months is now wanted in a few hours, sometimes in minutes. On the screen the AI agents work without a crease: the monitor is the only thing still straight. Everything around it gives way. The keyboard and the mouse drip off the desk, the clock slides down the wall and the person at work, overloaded, has taken its shape. The machines have sped up, people have not.',
  },
};
