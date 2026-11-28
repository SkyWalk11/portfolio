// Copied into public/kit by `pnpm kit`: Next's image import can't size an SVG sprite.
export const KIT = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/kit`;
const href = `${KIT}/icons.svg`;

/** One icon from the shared sprite (decorative: label the control, not the icon). */
export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <svg className={`pf-icon ${className}`} aria-hidden="true">
      <use href={`${href}#${name}`} />
    </svg>
  );
}
