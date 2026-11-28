import type { MetadataRoute } from 'next';
import { profile } from '@/content';

export const dynamic = 'force-static';

// ponytail: shell only for now; each demo subtask adds its /demo/<stack>/ path here.
const paths = [
  '/',
  '/demo/react/',
  '/demo/svelte/',
  '/demo/svelte/events/',
  '/demo/svelte/how-its-built/',
  '/demo/next/',
  '/demo/next/customers/',
  '/demo/next/how-its-built/',
  '/demo/php/',
  '/demo/filament/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `${profile.siteUrl}${process.env.BASE_PATH ?? ''}`;
  return paths.map((p) => ({ url: `${base}${p}` }));
}
