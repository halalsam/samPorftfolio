import { image } from '../media';
import type { PostSource } from '@/lib/blog';

// DRAFT, written from the 36X case study and docs/blog-topics.md (#1).
// Fill in every [NEED: ...], check the code against the repo, set the real
// publish date, then remove `draft`.

const post: PostSource = {
  slug: 'medusa-v2-strapi-5-self-hosted',
  title: 'Medusa v2 and Strapi 5: two-way sync, self-hosted with Docker and Traefik',
  description:
    'How the 36X store keeps Medusa v2 and Strapi 5 in sync both ways, and runs twelve containers behind Traefik with zero-downtime deploys.',
  published: '2026-12-29',
  reader: 'developer',
  cover: image('/projects/36x/home-desktop-top.jpg', '36X storefront home page', 1600, 1000),
  project: '36x',
  tags: ['Medusa v2', 'Strapi 5', 'Docker Compose', 'Traefik', 'self-hosting'],
  draft: true,
  body: `
[36X](/projects/36x) is a streetwear label with a cinematic storefront. Behind it, Medusa 2.13 runs the commerce and Strapi 5 runs the content, and the two have to agree about every product. Medusa's own docs cover a one-way Strapi integration. This post covers the rest: syncing both ways, catching what the events miss, and hosting all of it yourself.

## Why run both

Medusa is good at commerce: products, variants, prices, stock, carts, orders and payments. It isn't a place where an editor wants to write a collection story or lay out a landing page.

Strapi is good at exactly that. On 36X it holds fifteen content types and gives editors draft previews on the live storefront.

So the split is:

- **Medusa owns** anything that affects money or stock: products, variants, options, prices, inventory, orders.
- **Strapi owns** anything editorial: rich descriptions, imagery, collection pages, campaign content.

Product records exist in both. Medusa creates them, Strapi enriches them, and the sync keeps the shared fields equal.

## Medusa to Strapi: event subscribers

Every change in Medusa emits an event. 36X has 24 subscribers listening for product, variant, option, collection and category events and pushing each change into Strapi.

They run in a separate Medusa process started in worker mode, so the API process that serves the storefront never waits on Strapi. A subscriber in Medusa v2 has this shape:

\`\`\`ts
import type { SubscriberArgs, SubscriberConfig } from '@medusajs/framework';

export default async function syncProduct({ event, container }: SubscriberArgs<{ id: string }>) {
  // load the product from Medusa, then upsert it in Strapi
}

export const config: SubscriberConfig = {
  event: ['product.created', 'product.updated'],
};
\`\`\`

[NEED: what the real subscriber does: which fields it sends, and how it finds the matching Strapi entry]

## Strapi to Medusa: the webhook

Edits made in Strapi come back through a webhook into Medusa at \`/webhooks/strapi\`.

This is where two-way sync usually breaks. Medusa updates Strapi, Strapi fires its webhook, the webhook updates Medusa, Medusa fires its event, and the loop never stops.

[NEED: how 36X stops the loop: an origin flag, comparing values before writing, or something else]

## The nightly full sync

Events get lost. A container restarts mid-request, a deploy lands at the wrong second, or someone edits data directly. So events alone aren't enough.

36X runs a full sync every night as a scheduled Medusa job, and an admin page can start one by hand with live progress. If the two systems ever drift apart, they agree again by morning.

## Docker Compose and Traefik

The whole store is twelve Docker Compose services on one server:

- the Next.js storefront and the Medusa API, two replicas each
- the Medusa worker and Strapi
- three Postgres 16 databases (commerce, CMS, analytics), Redis 7 and Meilisearch
- self-hosted Umami for analytics, and Traefik v3 in front of it all

Traefik handles TLS through Let's Encrypt, HSTS and rate limiting, and routes traffic to the storefront, Medusa, Strapi and Umami. Health checks gate every dependency, so nothing starts until the database under it is ready. Server-side requests from the storefront go over the Docker network, not out through Traefik and back.

## Deploying with no downtime

A push to \`main\` runs a GitHub Actions workflow. A paths filter works out which services changed, and an SSH deploy rebuilds only those.

The storefront and the API roll out with docker-rollout: new replicas start, pass their health checks, and only then do the old ones drain. Customers never see a gap.

## What I'd tell you before you start

Running both systems is more work than running one. It pays off when editors need real content tools and the commerce side needs to stay strict. If your store is small and the product pages are simple, Medusa alone, or a hosted platform, is probably enough.

The full build, with the architecture diagram, is in the [36X case study](/projects/36x). If you're planning a store like this and want help, [send me an enquiry](/contact).
`,
};

export default post;
