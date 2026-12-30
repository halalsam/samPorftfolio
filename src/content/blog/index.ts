// Blog posts. Add a file in this folder, then list it here. Order on the site
// comes from each post's `published` date, not this list.
//
// Fields (see PostSource in src/lib/blog.ts): slug, title, description
// (~155 chars, used for search results and the standfirst), published and
// updated (YYYY-MM-DD), reader ('client' | 'developer'), cover (real
// dimensions), project (related case-study slug), tags, draft, body
// (Markdown). End every post with a link to /contact.
import type { PostSource } from '@/lib/blog';
import fairBadmintonClubNight from './fair-badminton-club-night';
import medusaStrapi from './medusa-v2-strapi-5-self-hosted';

export const posts: PostSource[] = [fairBadmintonClubNight, medusaStrapi];
