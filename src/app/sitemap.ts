import type { MetadataRoute } from 'next';
import { getCaseStudies } from '@/lib/content';
import { getPosts } from '@/lib/blog';
import type { Media } from '@/lib/content/types';
import { absoluteUrl } from '@/lib/site';

// /sitemap.xml — every indexable page. Archive projects link out to other
// sites, so only case studies (which live here) are listed. /reviews and
// /onboarding are left out on purpose; see robots.ts. Drafts never appear.
//
// lastmod is only given where a real date exists (blog posts). Stamping
// every URL with the build time teaches Google to ignore lastmod entirely.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getCaseStudies(), getPosts().then((all) => all.filter((p) => !p.draft))]);
  const imageOf = (media: Media | null) => (media && !media.mime?.startsWith('video/') ? [absoluteUrl(media.url)] : undefined);

  return [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1, images: [absoluteUrl('/brand/icon-maskable-512.png')] },
    ...projects.map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: imageOf(p.cover),
    })),
    ...(posts.length
      ? [
          { url: absoluteUrl('/blog'), lastModified: posts[0].updated, changeFrequency: 'weekly' as const, priority: 0.7 },
          ...posts.map((p) => ({
            url: absoluteUrl(`/blog/${p.slug}`),
            lastModified: p.updated,
            changeFrequency: 'yearly' as const,
            priority: 0.6,
            images: imageOf(p.cover),
          })),
        ]
      : []),
    { url: absoluteUrl('/contact'), changeFrequency: 'yearly', priority: 0.5 },
  ];
}
