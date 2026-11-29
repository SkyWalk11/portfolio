import profileJson from './profile.json';
import experienceJson from './experience.json';
import demosJson from './demos.json';

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  github: string;
  facebook: string;
  siteUrl: string;
  repoUrl: string;
}

export interface Experience {
  role: string;
  company: string;
  /** Redrawn logo in components/company-logos.tsx. */
  logo?: 'iquri' | 'easygold';
  start: string;
  end: string;
  summary: string;
}

export const profile: Profile = profileJson;
export const experience = experienceJson as Experience[];

/** A sample app on this site, built with its own stack (shown as a clickable card on the home page). */
export interface Demo {
  id: string;
  product: string;
  title: string;
  summary: string;
  /** Path without BASE_PATH, e.g. "/demo/next/". */
  href: string;
  /** simple-icons slug of the main framework. */
  icon: string;
  art: 'shop' | 'track' | 'auction' | 'cms';
  /** Kind of product; every demo is a different one. */
  type: string;
  /** The stack combo, front to back, as connected chips (simple-icons slug per part). */
  combo: { name: string; icon: string }[];
  stack: string[];
  /** live = links to the running app; building = planned, shown but not linked yet. */
  status: 'live' | 'building';
}

export const demos = demosJson as Demo[];
