import t1900de from './tesla-1900.de.json';
import t1900en from './tesla-1900.en.json';
import t1931de from './tesla-1931.de.json';
import t1931en from './tesla-1931.en.json';

export type Block =
  | { t: 'h'; x: string }
  | { t: 'p'; x: string }
  | { t: 'note'; x: string }
  | { t: 'sep' }
  | { t: 'poem'; x: string[] }
  | { t: 'fig'; src: string; label: string; cap: string; note?: string };

type Sprache = 'de' | 'en';

export interface Werk {
  slug: string;
  autor: string;
  jahr: number;
  titel: string;
  untertitel?: string;
  coverTitel: string;
  /** SVG-Pfade fürs Cover-Symbol (viewBox 0 0 20 20) */
  symbol: string;
  /** Optionales Schwarzweiß-Porträt fürs Cover */
  portraet?: string;
  zitat: Record<Sprache, string>;
  kurz: Record<Sprache, string>;
  vorspann?: Record<Sprache, string>;
  pdf: string;
  pdfLabel: Record<Sprache, string>;
  bloecke: Record<Sprache, Block[]>;
}

export const werke: Werk[] = [
  {
    slug: 'tesla-1900',
    autor: 'Nikola Tesla',
    jahr: 1900,
    titel: 'The Problem of Increasing Human Energy',
    untertitel: 'With Special Reference to the Harnessing of the Sun’s Energy',
    coverTitel: 'The Problem of Increasing Human Energy',
    portraet: '/bibliothek/tesla-portraet.jpg',
    symbol:
      '<circle cx="10" cy="10" r="3.6" stroke="#C9D2E0" stroke-width="1.4"/><path d="M10 1.5 V4 M10 16 V18.5 M1.5 10 H4 M16 10 H18.5 M4 4 L5.8 5.8 M14.2 14.2 L16 16 M16 4 L14.2 5.8 M5.8 14.2 L4 16" stroke="#C9D2E0" stroke-width="1.4" stroke-linecap="round"/>',
    zitat: {
      de: 'Tesla, Nikola (1900): <b>The Problem of Increasing Human Energy. With Special Reference to the Harnessing of the Sun’s Energy.</b> The Century Magazine 60 (2), Juni 1900, S. 175–211.',
      en: 'Tesla, Nikola (1900): <b>The Problem of Increasing Human Energy. With Special Reference to the Harnessing of the Sun’s Energy.</b> The Century Magazine 60 (2), June 1900, pp. 175–211.',
    },
    kurz: {
      de: 'Teslas großer Essay über Energie und Fortschritt: wie sich die Kraft der Menschheit steigern lässt, von der Nutzung der Sonne über drahtlose Energieübertragung bis zur Maschine, die Energie aus der Umgebung zieht.',
      en: 'Tesla’s great essay on energy and progress: how the energy of humanity can be increased, from harnessing the sun to wireless transmission of power and a machine drawing energy from the ambient medium.',
    },
    pdf: '/bibliothek/tesla-1900-problem-of-increasing-human-energy.pdf',
    pdfLabel: { de: 'PDF, Originalscan, englisch', en: 'PDF, original scan' },
    bloecke: { de: t1900de.blocks as Block[], en: t1900en.blocks as Block[] },
  },
  {
    slug: 'tesla-1931',
    autor: 'Nikola Tesla',
    jahr: 1931,
    titel: 'Our Future Motive Power',
    coverTitel: 'Our Future Motive Power',
    portraet: '/bibliothek/tesla-portraet.jpg',
    symbol:
      '<path d="M2 8 Q5 5 8 8 T14 8 T20 8" stroke="#C9D2E0" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M2 13 Q5 10 8 13 T14 13 T20 13" stroke="#C9D2E0" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M2 18 H18" stroke="#C9D2E0" stroke-width="1.4" stroke-linecap="round"/>',
    zitat: {
      de: 'Tesla, Nikola (1931): <b>Our Future Motive Power.</b> Everyday Science and Mechanics, Dezember 1931, S. 230–236.',
      en: 'Tesla, Nikola (1931): <b>Our Future Motive Power.</b> Everyday Science and Mechanics, December 1931, pp. 230–236.',
    },
    kurz: {
      de: 'Tesla prüft die Kraftquellen der Zukunft, von Sonne, Wind und Gezeiten bis zur Wärme des Meeres und der Erde, und entwirft Meereswärmekraftwerke, ein schwimmendes Kraftwerk und ein Schiff, das von der Wärme des Wassers angetrieben wird.',
      en: 'Tesla surveys the power sources of the future, from sun, wind and tides to the heat of the ocean and the earth, and designs ocean thermal plants, a floating power station and a ship driven by the heat of the water.',
    },
    vorspann: {
      de: 'In diesem lehrreichen Artikel untersucht der große Wissenschaftler und Erfinder, der mit seinen Wechselstrommotoren und seinem Verteilungssystem Industrie und Nachrichtenwesen umwälzte und mit seinen Hochfrequenzforschungen dem Rundfunk den Weg bereitete, wie sich Kraft als Ersatz für unseren vergeudeten Brennstoff gewinnen lässt, und zeigt die Methode, die verborgenen Quellen der Erde anzuzapfen, die die Industrie künftiger Generationen tragen werden. (Die Redaktion)',
      en: 'In this instructive article, the great scientist and inventor who revolutionized industry and communication with his alternating current motors and distributing system, and opened the way for radio with his high-frequency researches, analyzes the problem of obtaining power to replace our wasted fuel, and indicates the method of tapping the earth’s hidden resources which will support the industry of future generations. (Editor)',
    },
    pdf: '/bibliothek/tesla-1931-our-future-motive-power.pdf',
    pdfLabel: { de: 'PDF, Originalseite und Abschrift, englisch', en: 'PDF, original page and transcript' },
    bloecke: { de: t1931de.blocks as Block[], en: t1931en.blocks as Block[] },
  },
];

/** Einfaches Inline-Markup der Lesefassungen: *kursiv* */
export function inline(s: string): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\*([^*\s][^*]*?)\*/g, '<em>$1</em>');
}
