import type { MetadataRoute } from 'next';
import { buildRobotsPolicy, isPublicIndexingEnabled } from '@/lib/launch-controls';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  // Permit policy verification on the official production site, without
  // enabling general indexing or relaxing preview protections.
  return buildRobotsPolicy(isPublicIndexingEnabled(), process.env.VERCEL_ENV === 'production');
}
