import { cache } from 'react';
import { posts as sources } from '@/content/blog';
import type { Media } from '@/lib/content/types';

// The only API pages use for blog posts. Posts are local files in
// src/content/blog; see the README there for the fields.

export type Reader = 'client' | 'developer';

export interface PostSource {
  slug: string;
  title: string;
  /** Meta description and standfirst, about 155 characters. */
  description: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD; defaults to `published`. */
  updated?: string;
  reader: Reader;
  cover: Media;
  /** Slug of the related case study, if any. */
  project?: string;
  tags?: string[];
  /** Drafts render in development only: no list, sitemap, RSS or URL in production. */
  draft?: boolean;
  /** Markdown: ## and ### headings, paragraphs, - and 1. lists, > quotes, ``` code, **bold**, *italic*, `code`, [links](/path). */
  body: string;
}

export interface Heading {
  id: string;
  text: string;
}

export interface Post extends Omit<PostSource, 'updated'> {
  updated: string;
  words: number;
  minutes: number;
  headings: Heading[];
}

const SHOW_DRAFTS = process.env.NODE_ENV !== 'production' || process.env.SHOW_DRAFTS === '1';

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[`*_[\]()]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Strip inline markdown so headings and word counts read as plain text. */
export const plain = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*`]/g, '')
    .trim();

function toPost(source: PostSource): Post {
  const words = plain(source.body.replace(/```[\s\S]*?```/g, '')).split(/\s+/).filter(Boolean).length;
  const headings = source.body
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => {
      const text = plain(line.slice(3));
      return { id: slugify(text), text };
    });
  return { ...source, updated: source.updated ?? source.published, words, minutes: Math.max(1, Math.round(words / 220)), headings };
}

/** Published posts, newest first (plus drafts outside production). */
export const getPosts = cache(async () =>
  sources
    .filter((p) => SHOW_DRAFTS || !p.draft)
    .map(toPost)
    .sort((a, b) => b.published.localeCompare(a.published)),
);

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

/** Other posts for the foot of a post: same reader first, then newest. */
export async function getRelatedPosts(slug: string, count = 2) {
  const all = await getPosts();
  const current = all.find((p) => p.slug === slug);
  return all
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.reader === current?.reader) - Number(a.reader === current?.reader))
    .slice(0, count);
}

const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (iso: string) => DATE.format(new Date(`${iso}T00:00:00Z`));

export const READER_LABEL: Record<Reader, string> = { client: 'For clients', developer: 'For developers' };
