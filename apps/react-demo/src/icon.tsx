import sprite from '@pf/ui-kit/icons.svg?url';

/** One icon from the shared sprite (decorative: label the control, not the icon). */
export function Icon({ name }: { name: string }) {
  return (
    <svg className="pf-icon" aria-hidden="true">
      <use href={`${sprite}#${name}`} />
    </svg>
  );
}
