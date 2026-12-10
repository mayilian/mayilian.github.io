export interface Project {
  name: string;
  url: string;
  description: string;
  kind: string;
  // Featured projects get a card with an image, a "why" line, facts and stack.
  featured?: {
    image: string;
    why: string;
    facts: string[];
    stack?: string[];
  };
}

export const projects: Project[] = [
  {
    name: 'loor.news',
    url: 'https://loor.news/',
    description: 'Armenian news, ranked by importance: daily and weekly top headlines from 31 Armenian sources.',
    kind: 'Web',
    featured: {
      image: '/projects/loor.webp',
      why: 'Armenian news without the noise: the 1% of headlines that actually matter, ranked daily.',
      facts: ['31 sources', 'Daily + weekly digest'],
    },
  },
  {
    name: 'SpeakFluent',
    url: 'https://speakfluent.app/',
    description: 'Speaking-exam simulator for the Dutch inburgering exam, with timed mock tests and AI pronunciation feedback.',
    kind: 'iOS · Android',
    featured: {
      image: '/projects/speakfluent.webp',
      why: 'Mock exams and AI feedback for the Dutch inburgering speaking test, built for people learning Dutch as newcomers.',
      facts: ['3,000+ users', 'iOS + Android'],
    },
  },
  {
    name: 'Building the Desk',
    url: 'https://radiowaveshare.vercel.app/',
    description: 'A desk companion on an ESP32-S3 board that plays a radio, shows news and draws a generative weather sky.',
    kind: 'Hardware',
    featured: {
      image: '/projects/desk.webp',
      why: 'A tiny desk device running my own radio station, loor.news and a generative weather sky.',
      facts: ['ESP32-S3', 'Rewritten in C++'],
    },
  },
  {
    name: 'radiobananas',
    url: 'https://radiobananas.art/',
    description: 'An always-on music radio that every listener hears in sync.',
    kind: 'Web',
    featured: {
      image: '/projects/radiobananas.webp',
      why: 'My own always-on radio station: every listener hears the same track at the same moment.',
      facts: ['Live 24/7', 'In sync for everyone'],
    },
  },
  {
    name: 'Nostos',
    url: 'https://sail-to-ithaca.vercel.app/',
    description: "An interactive voyage with Odysseus's crew from Troy to Ithaca.",
    kind: 'Web',
  },
  {
    name: 'My Ching',
    url: 'https://myching.app/',
    description: 'I Ching, the Book of Changes, for personal readings.',
    kind: 'Web',
  },
  {
    name: 'Choose Life',
    url: 'https://trainspotting.vercel.app/',
    description: 'An interactive audiovisual piece. Sound on.',
    kind: 'Web',
  },
  {
    name: 'Dopamine Ratt',
    url: 'https://play.google.com/store/apps/details?id=com.dopamine.ratt',
    description: 'An app blocker for Android.',
    kind: 'Android',
  },
];

export const featured = projects.filter((p) => p.featured);
export const others = projects.filter((p) => !p.featured);
