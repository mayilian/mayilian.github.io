import { siAdyen, siPicsart, siVmware } from 'simple-icons';

export interface Job {
  company: string;
  url: string;
  // Optional details. Anything left empty is simply not shown.
  role?: string;
  period?: string;
  location?: string;
  // Logo: an SVG path on a 24x24 grid, or a short text mark.
  logo: { path?: string; text?: string; fg: string; bg: string; size?: number };
}

// Newest first.
export const jobs: Job[] = [
  {
    company: 'AWS',
    url: 'https://aws.amazon.com/',
    period: 'Present',
    location: 'Amsterdam',
    logo: { text: 'aws', fg: '#ff9900', bg: '#232f3e' },
  },
  {
    company: 'Adyen',
    url: 'https://www.adyen.com/',
    logo: { path: siAdyen.path, fg: '#ffffff', bg: `#${siAdyen.hex}`, size: 36 },
  },
  {
    company: 'VMware',
    url: 'https://www.vmware.com/',
    logo: { path: siVmware.path, fg: '#ffffff', bg: `#${siVmware.hex}`, size: 38 },
  },
  {
    company: 'Picsart',
    url: 'https://picsart.com/',
    logo: { path: siPicsart.path, fg: '#ffffff', bg: `#${siPicsart.hex}` },
  },
  {
    company: 'Synopsys',
    url: 'https://www.synopsys.com/',
    logo: { text: 'S', fg: '#ffffff', bg: '#5a2d82' },
  },
];
