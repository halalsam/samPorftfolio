import Link from 'next/link';
import Page from '@/components/Page';
import Wrapper from '@/components/Wrapper';
import CustomCursor from '@/components/custom-crusor/Cursor';
import AppContext from '@/context/globalContext';
import JsonLd from '@/components/JsonLd';
import PostRow from '@/components/blog/PostRow';
import { Rise } from '@/components/ui/reveal';
import { thunder } from '@/lib/fonts';
import { getPosts } from '@/lib/blog';
import { BLOG_DESCRIPTION, blogJsonLd, pageMetadata } from '@/lib/site';

export async function generateMetadata() {
  const posts = await getPosts();
  return pageMetadata({
    title: 'Blog',
    description: BLOG_DESCRIPTION,
    path: '/blog',
    // An empty index is a thin page; keep it out of search until a post is live.
    noindex: posts.length === 0,
  });
}

export default async function Blog() {
  const posts = await getPosts();
  return (
    <AppContext>
      {posts.length ? <JsonLd data={blogJsonLd(posts)} /> : null}
      <div className="flex min-h-screen flex-col">
        <CustomCursor />
        <Page showPreloader={false}>
          <Wrapper>
            <div className="pt-16 sm:pt-24">
              <Rise as="h1" text="Blog" className={`${thunder.className} text-[clamp(5.5rem,22vw,22rem)] uppercase leading-[0.86] text-white`} />
              <p className="mt-8 max-w-[28ch] text-[clamp(1.5rem,2.6vw,2.5rem)] font-light leading-[1.15] tracking-[-0.02em] text-white">
                How my projects were built, and what to check before you pay someone to build yours.
              </p>
            </div>

            {posts.length ? (
              <ul className="mt-20 border-b border-white/10 sm:mt-28">
                {posts.map((post) => (
                  <PostRow key={post.slug} post={post} />
                ))}
              </ul>
            ) : (
              <div className="mt-20 border-t border-white/10 pt-10 sm:mt-28">
                <p className="max-w-[40ch] text-lg text-lightGrey">
                  The first posts are being written. Until then, the{' '}
                  <Link href="/#work" className="text-white underline decoration-signal decoration-2 underline-offset-4">
                    case studies
                  </Link>{' '}
                  show how each project was built.
                </p>
              </div>
            )}
          </Wrapper>
        </Page>
      </div>
    </AppContext>
  );
}
