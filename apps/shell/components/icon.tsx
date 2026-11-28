// Copied into public/kit by `pnpm kit`: Next's image import can't size an SVG sprite.
const href = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/kit/icons.svg`;

/** One line icon from the shared @pf/ui-kit sprite (decorative). */
export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <svg className={`pf-icon ${className}`} aria-hidden="true">
      <use href={`${href}#${name}`} />
    </svg>
  );
}

/** A brand mark from simple-icons (filled path, 24×24). */
export function BrandIcon({ path, className = '' }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d={path} />
    </svg>
  );
}
