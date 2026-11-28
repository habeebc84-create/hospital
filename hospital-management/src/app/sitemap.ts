import type { MetadataRoute } from 'next';
import { DOCTORS } from '@/lib/mock-data';

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/doctors', '/book', '/about', '/contact'];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...DOCTORS.map((d) => ({ url: `${base}/doctors/${d.id}`, lastModified: new Date() })),
  ];
}
