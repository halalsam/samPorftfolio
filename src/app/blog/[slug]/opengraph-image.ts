import { OG_SIZE, renderOg } from '@/lib/og';
import { READER_LABEL, formatDate, getPost, getPosts } from '@/lib/blog';
import { SITE } from '@/lib/site';

export const alt = `Blog post by ${SITE.name}`;
export const size = OG_SIZE;
export const contentType = 'image/png';

// Rendered at build time alongside the posts.
export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return renderOg({ title: SITE.title });
  return renderOg({
    eyebrow: READER_LABEL[post.reader],
    title: post.title,
    footnote: `${formatDate(post.published)}  ·  ${post.minutes} min read`,
  });
}
