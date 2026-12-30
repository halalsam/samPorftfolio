import type { Metadata } from 'next';
import { EMAIL, PHONE, SOCIALS } from '@/lib/contact';
import type { Project } from '@/lib/content/types';
import type { Post } from '@/lib/blog';

// One place for who the site is about and where it lives. Metadata, the
// sitemap, robots, the manifest, OG images and JSON-LD all read from here.

// Absolute base for canonical URLs, the sitemap and OG images. Set
// NEXT_PUBLIC_SITE_URL in production; on Vercel the production domain is
// picked up automatically.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '');

// Only the production deployment may be indexed; previews and local builds
// tell crawlers to stay out so they never compete with the real site.
export const INDEXABLE = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : process.env.NODE_ENV === 'production';

export const SITE = {
  name: 'Sameer Khan',
  shortName: 'sam',
  alternateNames: ['Sam', 'Sammk21'],
  jobTitle: 'Full-Stack Developer & Designer',
  title: 'Sameer Khan (Sam) — Full-Stack Developer & Designer',
  // Written for people hiring, not for employers: what Sam makes and for whom.
  description:
    'Sameer Khan (Sam) designs, builds and runs web apps, mobile apps and their servers for founders, startups and small businesses. Next.js, NestJS, React Native.',
  locale: 'en_US',
  background: '#100f0f',
  signal: '#ff2b1f',
  keywords: [
    'Sameer Khan',
    'Sam',
    'full-stack developer',
    'web developer',
    'frontend developer',
    'Next.js developer',
    'React developer',
    'React Native developer',
    'NestJS developer',
    'Node.js developer',
    'UI designer',
    'motion design',
    'portfolio',
  ],
  knowsAbout: [
    'Next.js',
    'React',
    'React Native',
    'Expo',
    'NestJS',
    'Node.js',
    'TypeScript',
    'PostgreSQL',
    'Redis',
    'Strapi',
    'Medusa',
    'DevOps',
    'Linux',
    'UI design',
    'Motion design',
  ],
};

export const absoluteUrl = (path = '/') => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

/**
 * Full metadata for a page. Next shallow-merges `openGraph` and `twitter`
 * per segment, so every page builds complete objects here instead of
 * relying on the root layout's (which would be replaced, not merged).
 * Canonical and og:url are always the page's own path.
 */
interface PageMeta {
  title?: string;
  description?: string;
  path?: string;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
  /** Blog posts: dates (YYYY-MM-DD) and tags for og:article:*. */
  article?: { publishedTime: string; modifiedTime?: string; tags?: string[] };
  noindex?: boolean;
}

export const RSS_PATH = '/blog/rss.xml';

export function pageMetadata({ title, description = SITE.description, path = '/', type = 'website', absoluteTitle = false, article, noindex = false }: PageMeta): Metadata {
  const ogTitle = absoluteTitle || !title ? title ?? SITE.title : `${title} — ${SITE.name}`;
  const og = { url: path, siteName: SITE.name, locale: SITE.locale, title: ogTitle, description };
  return {
    title: absoluteTitle ? { absolute: title ?? SITE.title } : title,
    description,
    // The feed is advertised on every page (alternates replace the root's).
    alternates: { canonical: path, types: { 'application/rss+xml': [{ url: RSS_PATH, title: `${SITE.name} — Blog` }] } },
    openGraph:
      type === 'article'
        ? { ...og, type: 'article', publishedTime: article?.publishedTime, modifiedTime: article?.modifiedTime, authors: [SITE_URL], tags: article?.tags }
        : { ...og, type: 'website' },
    twitter: { card: 'summary_large_image', title: ogTitle, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const personJsonLd = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  url: SITE_URL,
  email: EMAIL.href,
  telephone: PHONE.href.replace('tel:', ''),
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  jobTitle: SITE.jobTitle,
  description: SITE.description,
  // The logo mark, square and full-bleed, so it crops cleanly in any preview.
  image: absoluteUrl('/brand/icon-maskable-512.png'),
  knowsAbout: SITE.knowsAbout,
  sameAs: SOCIALS.map((s) => s.href),
});

export const websiteJsonLd = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  description: SITE.description,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
});

export const profilePageJsonLd = (projects: Pick<Project, 'slug'>[] = []) => ({
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/#profile`,
  url: SITE_URL,
  name: SITE.title,
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: { '@id': PERSON_ID },
  hasPart: projects.map((p) => ({ '@id': `${absoluteUrl(`/projects/${p.slug}`)}#work` })),
});

export const projectJsonLd = (project: Project) => {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const image = project.cover && !project.cover.mime?.startsWith('video/') ? absoluteUrl(project.cover.url) : undefined;
  return [
    {
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      url,
      name: project.title,
      headline: project.seo?.title ?? `${project.title} — ${project.tagline}`,
      description: project.seo?.description ?? project.summary,
      abstract: project.tagline,
      image,
      // Only a plain year is a valid date; ranges like "2025—26" are left out.
      dateCreated: /^\d{4}$/.test(project.year ?? '') ? project.year : undefined,
      keywords: project.platforms?.join(', ') || undefined,
      creator: { '@id': PERSON_ID },
      author: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID },
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Work', item: absoluteUrl('/#work') },
        { '@type': 'ListItem', position: 3, name: project.title, item: url },
      ],
    },
  ];
};

export const BLOG_DESCRIPTION =
  'How my projects were built, and what to check before you pay someone to build yours. Notes for founders, clubs, small businesses and developers.';

const author = () => ({ '@type': 'Person', '@id': PERSON_ID, name: SITE.name, url: SITE_URL });
const BLOG_URL = `${SITE_URL}/blog`;
const BLOG_ID = `${BLOG_URL}#blog`;

const breadcrumbs = (trail: { name: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', url: SITE_URL }, ...trail].map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: t.url })),
});

export const blogJsonLd = (posts: Pick<Post, 'slug'>[]) => [
  {
    '@type': 'Blog',
    '@id': BLOG_ID,
    url: BLOG_URL,
    name: `${SITE.name} — Blog`,
    description: BLOG_DESCRIPTION,
    inLanguage: 'en',
    author: author(),
    publisher: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
    blogPost: posts.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}`)}#post` })),
  },
  breadcrumbs([{ name: 'Blog', url: BLOG_URL }]),
];

export const blogPostingJsonLd = (post: Post) => {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#post`,
      url,
      mainEntityOfPage: url,
      headline: post.title,
      description: post.description,
      image: [absoluteUrl(post.cover.url), absoluteUrl(`/blog/${post.slug}/opengraph-image`)],
      datePublished: post.published,
      dateModified: post.updated,
      author: author(),
      publisher: author(),
      isPartOf: { '@id': BLOG_ID },
      inLanguage: 'en',
      wordCount: post.words,
      keywords: post.tags?.join(', ') || undefined,
      about: post.project ? { '@id': `${absoluteUrl(`/projects/${post.project}`)}#work` } : undefined,
    },
    breadcrumbs([
      { name: 'Blog', url: BLOG_URL },
      { name: post.title, url },
    ]),
  ];
};

export const contactPageJsonLd = () => [
  {
    '@type': 'ContactPage',
    '@id': `${absoluteUrl('/contact')}#page`,
    url: absoluteUrl('/contact'),
    name: `Contact ${SITE.name}`,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  },
  breadcrumbs([{ name: 'Contact', url: absoluteUrl('/contact') }]),
];
