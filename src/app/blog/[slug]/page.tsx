import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PiArrowLeftThin, PiArrowUpRightThin } from 'react-icons/pi';
import Page from '@/components/Page';
import Wrapper from '@/components/Wrapper';
import CustomCursor from '@/components/custom-crusor/Cursor';
import AppContext from '@/context/globalContext';
import JsonLd from '@/components/JsonLd';
import Markdown from '@/components/blog/Markdown';
import PostRow from '@/components/blog/PostRow';
import WipeText from '@/components/ui/wipe-text';
import { Curtain } from '@/components/ui/reveal';
import { thunder } from '@/lib/fonts';
import { READER_LABEL, formatDate, getPost, getPosts, getRelatedPosts } from '@/lib/blog';
import { getProject } from '@/lib/content';
import { blogPostingJsonLd, pageMetadata } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

const FOCUS = 'outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal';

// Posts are files, so every slug is known at build time.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Post not found', robots: { index: false } };
  // The OG/Twitter image comes from ./opengraph-image.ts.
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    article: { publishedTime: post.published, modifiedTime: post.updated, tags: post.tags },
    noindex: post.draft,
  });
}

export default async function BlogPost({ params }: Params) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const [project, related] = await Promise.all([post.project ? getProject(post.project) : null, getRelatedPosts(slug)]);
  const updated = post.updated !== post.published;

  return (
    <AppContext>
      <JsonLd data={blogPostingJsonLd(post)} />
      <div className="flex min-h-screen flex-col">
        <CustomCursor />
        <Page showPreloader={false}>
          <Wrapper>
            <article className="pt-16 sm:pt-24">
              <Link href="/blog" className={`group inline-flex items-center gap-2 py-2 text-sm text-lightGrey transition-colors hover:text-white ${FOCUS}`}>
                <PiArrowLeftThin aria-hidden className="text-lg transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" />
                All posts
              </Link>

              <header className="mt-10">
                <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-lightGrey">
                  <span>{READER_LABEL[post.reader]}</span>
                  <time dateTime={post.published}>{formatDate(post.published)}</time>
                  <span>{post.minutes} min read</span>
                  {post.draft ? <span className="text-signal">Draft, hidden in production</span> : null}
                </p>
                <h1 className="mt-6 max-w-[20ch] text-balance text-[clamp(2.5rem,6vw,6rem)] font-light leading-[1.02] tracking-[-0.03em] text-white">{post.title}</h1>
                <p className="mt-8 max-w-[46ch] text-pretty text-[clamp(1.125rem,1.6vw,1.5rem)] leading-snug text-lightGrey">{post.description}</p>
              </header>

              <Curtain cover="bg-black" className="mt-14 aspect-[16/9] w-full bg-white/[0.04] sm:mt-20">
                <Image src={post.cover.url} alt={post.cover.alt} fill priority sizes="(min-width: 1400px) 1320px, 92vw" className="object-cover object-top" />
              </Curtain>

              <div className="mt-16 grid grid-cols-1 gap-y-12 sm:mt-24 lg:grid-cols-12 lg:gap-x-8">
                <aside className="hidden lg:col-span-3 lg:block">
                  <div className="sticky top-28">
                    {post.headings.length > 1 ? (
                      <nav aria-label="On this page">
                        <p className="text-sm text-lightGrey">On this page</p>
                        <ol className="mt-4 space-y-2.5 border-l border-white/10">
                          {post.headings.map((h) => (
                            <li key={h.id}>
                              <a href={`#${h.id}`} className={`-ml-px block border-l border-transparent py-0.5 pl-4 text-sm leading-snug text-white/60 transition-colors hover:border-signal hover:text-white ${FOCUS}`}>
                                {h.text}
                              </a>
                            </li>
                          ))}
                        </ol>
                      </nav>
                    ) : null}
                    {updated ? (
                      <p className="mt-10 text-sm text-lightGrey">
                        Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                      </p>
                    ) : null}
                  </div>
                </aside>

                <div className="min-w-0 max-w-[68ch] lg:col-span-7 lg:col-start-5">
                  <Markdown source={post.body} />
                  <p className="mt-16 border-t border-white/10 pt-8 text-sm text-lightGrey">
                    Written by{' '}
                    <Link href="/" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                      Sameer Khan
                    </Link>
                    , who designs, builds and runs apps for founders, clubs and small businesses.
                  </p>
                </div>
              </div>

              {project ? (
                <section className="mt-36 sm:mt-48">
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`group relative block border-t border-white/10 pt-8 ${FOCUS}`}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <span className="inline-flex items-center gap-1.5 text-sm text-lightGrey">
                        The case study
                        <PiArrowUpRightThin aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      </span>
                      {project.cover && !project.cover.mime.startsWith('video/') ? (
                        <span aria-hidden className="relative hidden aspect-16/10 w-[clamp(10rem,18vw,16rem)] overflow-hidden md:block">
                          <span className="absolute inset-0 translate-y-full transition-transform duration-700 ease-in-out-sharp group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none">
                            <Image src={project.cover.url} alt="" fill sizes="16rem" className="object-cover object-top" />
                          </span>
                        </span>
                      ) : null}
                    </div>
                    <h2 className={`${thunder.className} mt-2 pt-[0.06em] text-[clamp(5rem,17vw,17rem)] uppercase leading-none text-white`}>
                      <WipeText color={project.theme.accent}>{project.title}</WipeText>
                    </h2>
                    {project.tagline ? <p className="mt-4 max-w-[40ch] text-lg text-lightGrey">{project.tagline}</p> : null}
                  </Link>
                </section>
              ) : null}

              {related.length ? (
                <section className="mt-36 sm:mt-48">
                  <h2 className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-light leading-[1.1] tracking-[-0.02em] text-white">More from the blog</h2>
                  <ul className="mt-10 border-b border-white/10">
                    {related.map((p) => (
                      <PostRow key={p.slug} post={p} headingLevel="h3" />
                    ))}
                  </ul>
                </section>
              ) : null}
            </article>
          </Wrapper>
        </Page>
      </div>
    </AppContext>
  );
}
