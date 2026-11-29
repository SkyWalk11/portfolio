import type { Experience } from '@/content';

/**
 * Company marks drawn like the tech-stack icons: one colour (currentColor) on a 24×24 grid,
 * shown in a tinted tile in the company's tone. Shapes follow each company's own logo.
 */
const MARKS: Record<
  NonNullable<Experience['logo']>,
  { name: string; tone: string; mark: React.ReactNode }
> = {
  // iQuri Tech: a thick rounded hexagon with a speech-bubble tail at the bottom right, a thin
  // inner ring, and a cube in the middle.
  iquri: {
    name: 'iQuri Tech',
    tone: 'cyan',
    mark: (
      <>
        <path
          d="M12 2.2 19.6 6.6v8.8L12 19.8l-7.6-4.4V6.6Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M14.6 19.36 18.5 16.4v4.8Z" />
        <path
          d="M12 6.1 16.2 8.5v5L12 15.9l-4.2-2.4v-5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeLinejoin="round"
          opacity="0.6"
        />
        <path d="M12 8.2l2.6 1.5L12 11.2 9.4 9.7Zm-2.9 2.05 2.5 1.45v2.95l-2.5-1.45Zm5.8 0-2.5 1.45v2.95l2.5-1.45Z" />
      </>
    ),
  },
  // Easy Gold: the app icon's stacked "EASY / GOLD" wordmark over a rule.
  easygold: {
    name: 'Easy Gold',
    tone: 'amber',
    mark: (
      <>
        <text x="12" y="10" textAnchor="middle" style={{ font: '500 5.4px var(--pf-font-sans)' }}>
          EASY
        </text>
        <text
          x="12"
          y="17.4"
          textAnchor="middle"
          style={{ font: '800 7.6px var(--pf-font-sans)', letterSpacing: '-0.02em' }}
        >
          GOLD
        </text>
        <rect x="5" y="19.2" width="14" height="0.9" rx="0.45" />
      </>
    ),
  },
};

export function CompanyLogo({ logo }: { logo: Experience['logo'] }) {
  const m = logo && MARKS[logo];
  if (!m) return null;
  return (
    <span className={`company-icon tone-${m.tone}`} role="img" aria-label={m.name}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {m.mark}
      </svg>
    </span>
  );
}
