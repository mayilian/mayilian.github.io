import { siGithub, siX, siInstagram, siSoundcloud, siTelegram } from 'simple-icons';

// Simple Icons no longer ships LinkedIn, so this is a plain "in" mark.
const linkedin =
  'M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM8.6 7a1.6 1.6 0 1 1-3.2 0a1.6 1.6 0 1 1 3.2 0zM5.6 9.8h2.8v8.7H5.6zM10.6 9.8h2.7V11c.5-.8 1.5-1.4 2.8-1.4c2.2 0 3.3 1.4 3.3 3.8v5.1h-2.8v-4.6c0-1.2-.4-2-1.5-2s-1.7.8-1.7 2v4.6h-2.8z';

export type Social = { name: string; url: string; path: string };

// Shown up top, for people evaluating your work.
export const primary: Social[] = [
  { name: 'GitHub', url: 'https://github.com/mayilian', path: siGithub.path },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/davidmayilian', path: linkedin },
];

// Shown in the footer.
export const secondary: Social[] = [
  { name: 'X (Twitter)', url: 'https://twitter.com/mayiliand', path: siX.path },
  { name: 'Telegram: Reading with Davit', url: 'https://t.me/readingwithdavit', path: siTelegram.path },
  { name: 'Instagram', url: 'https://www.instagram.com/lifeundbananas', path: siInstagram.path },
  { name: 'SoundCloud', url: 'https://soundcloud.com/davidmailian', path: siSoundcloud.path },
];

export const FEEDBACK_URL = 'https://www.admonymous.co/mayiliad';
