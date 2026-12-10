import { siAdyen, siPicsart, siVmware, siAndroid } from 'simple-icons';

export interface Logo {
  path?: string; // SVG path on a 24x24 grid
  svg?: string; // or a full inline SVG
  text?: string; // or a short text mark
  fg: string;
  bg: string;
  size?: number;
}

export interface Role {
  title: string;
  start: string; // 'YYYY-MM'
  end?: string; // 'YYYY-MM', or omitted for present
  note?: string;
}

export interface Job {
  company: string;
  url?: string;
  location?: string;
  logo: Logo;
  roles: Role[]; // newest first
  about?: string;
  // One-line impact bullets shown on the home page.
  highlights?: string[];
  links?: { label: string; url: string }[];
  writing?: { label: string; url: string }[];
}

const awsLogo = `<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
  <text x="22" y="23" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="15" letter-spacing="-0.5" fill="#fff">aws</text>
  <path d="M10.5 28.5c6.8 4.2 16 4.2 22.5 0" fill="none" stroke="#ff9900" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M30 26.3l3.6 1.9-1.6 3.6" fill="none" stroke="#ff9900" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// Newest first.
export const jobs: Job[] = [
  {
    company: 'Amazon Web Services',
    url: 'https://aws.amazon.com/',
    location: 'Amsterdam',
    logo: { svg: awsLogo, fg: '#fff', bg: '#232f3e' },
    roles: [{ title: 'Software Engineer', start: '2021-11' }],
    about: "Building Amazon Q, AWS's generative-AI assistant. Before that, Dev Environments for Amazon CodeCatalyst.",
    highlights: [
      "Building Amazon Q, AWS's generative-AI assistant for developers and businesses.",
      'Built Dev Environments for Amazon CodeCatalyst: cloud workspaces developers code in.',
    ],
    links: [
      { label: 'Amazon Q', url: 'https://aws.amazon.com/q/' },
      { label: 'CodeCatalyst', url: 'https://codecatalyst.aws/' },
    ],
    writing: [{ label: 'The Missing Pirate Manual', url: '/blog/2023/the-missing-pirate-manual-amazon/' }],
  },
  {
    company: 'Adyen',
    url: 'https://www.adyen.com/',
    location: 'Amsterdam',
    logo: { path: siAdyen.path, fg: '#fff', bg: `#${siAdyen.hex}`, size: 36 },
    roles: [{ title: 'Software Engineer', start: '2020-02', end: '2021-10' }],
  },
  {
    company: 'VMware',
    url: 'https://www.vmware.com/',
    location: 'Yerevan',
    logo: { path: siVmware.path, fg: '#fff', bg: `#${siVmware.hex}`, size: 38 },
    roles: [
      { title: 'Senior Member of Technical Staff', start: '2019-07', end: '2020-02' },
      { title: 'Member of Technical Staff III', start: '2016-08', end: '2019-07' },
    ],
    about: 'Platform team, the core backend of vRealize Operations Manager.',
  },
  {
    company: 'Picsart',
    url: 'https://picsart.com/',
    logo: { path: siPicsart.path, fg: '#fff', bg: `#${siPicsart.hex}` },
    roles: [{ title: 'Software Developer', start: '2014-10', end: '2016-07' }],
    about:
      'The Picsart Android app: social-network features, analytics, support and notification integrations, and an in-house mobile analytics system built from scratch.',
    highlights: ['Built in-house mobile analytics from scratch for the Picsart Android app, used by millions.'],
  },
  {
    company: 'Startup',
    location: 'Yerevan',
    logo: { path: siAndroid.path, fg: '#fff', bg: `#${siAndroid.hex}` },
    roles: [{ title: 'Android Developer', start: '2013-08', end: '2014-11' }],
    about: "A parental-control app for monitoring children's phones.",
  },
  {
    company: 'Synopsys',
    url: 'https://www.synopsys.com/',
    logo: { text: 'S', fg: '#fff', bg: '#5a2d82' },
    roles: [
      { title: 'Software Engineer', start: '2012-11', end: '2014-03', note: 'A memory-compiler instance generation tool.' },
      { title: 'QA Intern', start: '2012-05', end: '2012-11', note: 'Test automation in shell and Tcl, GUI tests with Squish.' },
    ],
  },
];

// Ventures alongside the day job.
export const side: Job[] = [
  {
    company: 'loor.news',
    url: 'https://loor.news/',
    logo: { text: 'L', fg: '#fff', bg: '#1d1d1b' },
    roles: [{ title: 'Founder', start: '2025-07' }],
    about: 'The 1% of Armenian news that actually matters. No spin, no doomscroll.',
  },
  {
    company: 'SpeakFluent',
    url: 'https://speakfluent.app/',
    logo: { text: 'SF', fg: '#fff', bg: '#ff6b00' },
    roles: [{ title: 'Founder', start: '2023-07' }],
    about: 'Practice real conversations and pass the Dutch speaking exam.',
  },
];

// The move from Yerevan to Amsterdam, shown between these two companies.
export const move = {
  after: 'Adyen',
  label: 'Yerevan → Amsterdam',
  date: 'Feb 2020',
  writing: [
    { label: 'On Երկրից գնալ', url: '/blog/2023/on-leaving-armenia/' },
  ],
};

// ---- helpers ----
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const parse = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return { y, m };
};
const fmt = (ym?: string) => {
  if (!ym) return 'Present';
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
};
const now = () => {
  const d = new Date();
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
};

// Inclusive month count, like LinkedIn.
export const months = (start: string, end?: string) => {
  const a = parse(start);
  const b = parse(end ?? now());
  return (b.y - a.y) * 12 + (b.m - a.m) + 1;
};
export const duration = (n: number) => {
  const y = Math.floor(n / 12);
  const m = n % 12;
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ');
};
export const period = (r: Role) => `${fmt(r.start)} – ${fmt(r.end)}`;
export const jobMonths = (j: Job) => months(j.roles[j.roles.length - 1].start, j.roles[0].end);
