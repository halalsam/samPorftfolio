import Link from 'next/link';
import Image from 'next/image';
import WipeText from '@/components/ui/wipe-text';
import { READER_LABEL, formatDate, type Post } from '@/lib/blog';

const FOCUS = 'outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-signal';
const EASE = 'duration-700 ease-out-expo motion-reduce:transition-none';

/**
 * One post in an index: meta in the margin, the title as the thing to click
 * (it wipes to the signal red on hover or focus, the same move as the footer
 * email and the work list), and the cover, which sits dimmed until the row
 * is hovered so the titles lead. Stacks to cover, meta, title on phones.
 */
export default function PostRow({ post, headingLevel = 'h2' }: { post: Post; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <li className="border-t border-white/10">
      <Link href={`/blog/${post.slug}`} className={`group grid grid-cols-1 gap-y-5 py-10 md:grid-cols-12 md:gap-x-8 md:py-14 ${FOCUS}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-white/[0.04] md:order-last md:col-span-3">
          <Image
            src={post.cover.url}
            alt=""
            fill
            sizes="(min-width: 768px) 22vw, 92vw"
            className={`object-cover object-top transition-[transform,opacity,filter] ${EASE} md:opacity-60 md:grayscale group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0`}
          />
        </div>

        <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-lightGrey md:col-span-3 md:flex-col md:pt-2">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
          <span>{READER_LABEL[post.reader]}</span>
          <span>{post.minutes} min read</span>
          {post.draft ? <span className="text-signal">Draft</span> : null}
        </p>

        <div className="md:col-span-6">
          <Heading className="text-balance text-[clamp(1.75rem,3.2vw,3rem)] font-light leading-[1.08] tracking-[-0.02em] text-white">
            <WipeText color="#ff2b1f">{post.title}</WipeText>
          </Heading>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-lightGrey sm:text-lg">{post.description}</p>
        </div>
      </Link>
    </li>
  );
}
