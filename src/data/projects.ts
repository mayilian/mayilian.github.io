export interface Project {
  name: string;
  url: string;
  description: string;
  kind: string;
}

export const projects: Project[] = [
  {
    name: 'loor.news',
    url: 'https://loor.news/',
    description: 'Armenian news, ranked by importance: daily and weekly top headlines from 31 Armenian sources.',
    kind: 'Web',
  },
  {
    name: 'radiobananas',
    url: 'https://radiobananas.art/',
    description: 'An always-on music radio that every listener hears in sync.',
    kind: 'Web',
  },
  {
    name: 'SpeakFluent',
    url: 'https://speakfluent.app/',
    description: 'Speaking-exam simulator for the Dutch inburgering exam, with timed mock tests and AI pronunciation feedback.',
    kind: 'iOS · Android',
  },
  {
    name: 'Building the Desk',
    url: 'https://radiowaveshare.vercel.app/',
    description: 'A desk companion on an ESP32-S3 board that plays a radio, shows news and draws a generative weather sky.',
    kind: 'Hardware',
  },
  {
    name: 'Dopamine Ratt',
    url: 'https://play.google.com/store/apps/details?id=com.dopamine.ratt',
    description: 'An app blocker for Android.',
    kind: 'Android',
  },
  {
    name: 'My Ching',
    url: 'https://myching.app/',
    description: 'I Ching, the Book of Changes, for personal readings.',
    kind: 'Web',
  },
  {
    name: 'Nostos',
    url: 'https://sail-to-ithaca.vercel.app/',
    description: "An interactive voyage with Odysseus's crew from Troy to Ithaca.",
    kind: 'Web',
  },
  {
    name: 'Choose Life',
    url: 'https://trainspotting.vercel.app/',
    description: 'An interactive audiovisual piece. Sound on.',
    kind: 'Web',
  },
];
