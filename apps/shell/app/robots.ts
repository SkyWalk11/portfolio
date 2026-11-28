import type { MetadataRoute } from 'next';
import { profile } from '@/content';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const base = `${profile.siteUrl}${process.env.BASE_PATH ?? ''}`;
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${base}/sitemap.xml` };
}
