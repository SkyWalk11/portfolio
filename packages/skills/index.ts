import data from './skills.json';

export const BRANCHES = [
  'Languages',
  'Frameworks',
  'Database',
  'DevOps/Infra',
  'Tools',
  'AI',
] as const;
export type Branch = (typeof BRANCHES)[number];

export interface Skill {
  id: string;
  name: string;
  branch: Branch;
  /** simple-icons slug (shell maps it to an SVG); unknown slugs fall back to initials. */
  icon: string;
  /** Proficiency 1–5. */
  level: number;
  years: number;
  description: string;
  /** e.g. "/demo/react/" — without BASE_PATH. Absent = "coming soon". */
  demoPath?: string;
  /** Related skills, drawn as edges. Same-branch children also define the tree layout. */
  children: string[];
}

export const skills = data as Skill[];
