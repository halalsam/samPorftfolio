'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { thunder } from '@/lib/fonts';
import { isVideo } from '@/lib/content/normalize';
import { Curtain, Draw, EASE_OUT, HIDDEN, MASK, MASKED, Rise, useAmount } from '@/components/ui/reveal';
import LinkButton from './primitives/LinkButton';
import { MediaFill, aspectOf } from './primitives/Media';
import { BrowserFrame, PhoneFrame } from './primitives/Frames';
import { BLEED } from './theme';
import type { Hero as HeroData, Media, Project } from '@/lib/content/types';

const rise: Variants = {
  hidden: { y: HIDDEN },
  visible: (i: number = 0) => ({ y: '0%', transition: { delay: 0.12 + i * 0.04, duration: 1, ease: EASE_OUT } }),
};

// The page's one orchestrated load: title letters, then the tagline, the
// links, the spec rule and the media lifting its curtain.
const AT = { tagline: 0.45, media: 0.65, links: 0.75, spec: 0.85 };

const lift = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: EASE_OUT },
});

/** Video or image heroes run edge to edge across the panel and grow from
 *  slightly inset to full bleed as they scroll up to the top. With a
 *  portrait cut, phones get that one and md+ gets the landscape master;
 *  the hidden one never intersects, so it never plays. */
function HeroBand({ media, mobile }: { media: Media; mobile: Media | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const amp = useAmount(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const scale = useTransform([scrollYProgress, amp], ([p, a]: number[]) => 1 - (1 - p) * 0.06 * a);
  // Two videos would both preload eagerly, so a split hero only fetches metadata up front.
  const priority = !mobile || !isVideo(media);
  return (
    <motion.div ref={ref} style={{ scale }} className={`relative mt-16 origin-top sm:mt-24 ${BLEED}`}>
      <Curtain delay={AT.media}>
        {mobile ? (
          <div className="relative w-full md:hidden" style={{ aspectRatio: aspectOf(mobile, '9 / 16') }}>
            <MediaFill media={mobile} priority={priority} sizes="100vw" sound={isVideo(mobile)} />
          </div>
        ) : null}
        <div className={`relative w-full ${mobile ? 'hidden md:block' : ''}`} style={{ aspectRatio: aspectOf(media, '16 / 9') }}>
          <MediaFill media={media} priority={priority} sizes="100vw" sound={isVideo(media)} />
        </div>
      </Curtain>
    </motion.div>
  );
}

function HeroMedia({ hero }: { hero: HeroData | null }) {
  if (!hero?.media) return null;
  const { variant, media, url } = hero;
  if (variant === 'browser')
    return (
      <div className="mt-16 sm:mt-24">
        <BrowserFrame media={media} url={url} priority sizes="100vw" delay={AT.media} />
      </div>
    );
  if (variant === 'phone')
    return (
      <div className="mt-16 sm:mt-24">
        <PhoneFrame media={media} priority sizes="340px" delay={AT.media} />
      </div>
    );
  return <HeroBand media={media} mobile={hero.mobileMedia ?? null} />;
}

/** Year, role, platforms and (when it's up) a live status, in labelled
 *  columns. The dot is the only status dot on the page and means it. */
function Spec({ project }: { project: Project }) {
  const rows = [
    { label: 'Year', value: project.year },
    { label: 'Role', value: project.role },
    { label: 'Platforms', value: project.platforms.join(', ') },
  ].filter((r) => r.value);
  return (
    <div className="mt-14 sm:mt-20">
      <Draw className="h-px w-full text-pd-line" delay={AT.spec} />
      {/* each column follows the rule's pen as it draws across */}
      <dl className="grid grid-cols-2 gap-x-8 gap-y-6 pt-6 md:grid-cols-4">
        {rows.map((r, i) => (
          <motion.div key={r.label} {...lift(AT.spec + 0.1 + i * 0.08)}>
            <dt className="text-sm text-pd-faint">{r.label}</dt>
            <dd className="mt-1.5 text-base leading-snug text-pd-fg">{r.value}</dd>
          </motion.div>
        ))}
        {project.live ? (
          <motion.div {...lift(AT.spec + 0.1 + rows.length * 0.08)}>
            <dt className="text-sm text-pd-faint">Status</dt>
            <dd className="mt-1.5 flex items-center gap-2.5 text-base text-pd-fg">
              <span aria-hidden className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pd-accent opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-pd-accent" />
              </span>
              Live
            </dd>
          </motion.div>
        ) : null}
      </dl>
    </div>
  );
}

/** Project header: the giant title, tagline and links, a spec row, then
 *  the hero media. */
export default function Hero({ project }: { project: Project }) {
  const [primary, ...rest] = project.links;
  return (
    <header className="flex flex-col">
      <h1 className={`${thunder.className} mt-6 flex flex-wrap text-[clamp(5.5rem,19vw,19rem)] uppercase leading-[0.9] text-pd-fg`} aria-label={project.title}>
        {project.title.split('').map((char, i) => (
          <span key={i} aria-hidden className={MASK}>
            <motion.span variants={rise} custom={i} initial="hidden" animate="visible" className={MASKED}>
              {char === ' ' ? ' ' : char}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
        {project.tagline ? (
          <Rise
            as="p"
            text={project.tagline}
            delay={AT.tagline}
            className="max-w-[22ch] text-balance text-[clamp(1.75rem,3.4vw,3rem)] font-light leading-[1.1] tracking-[-0.02em] text-pd-fg lg:col-span-7"
          />
        ) : null}
        {primary ? (
          <motion.div
            {...lift(AT.links)}
            className="flex flex-wrap items-center gap-x-10 gap-y-6 lg:col-span-5 lg:justify-self-end"
          >
            <LinkButton link={primary} primary />
            {rest.map((link) => (
              <LinkButton key={link.href} link={link} />
            ))}
          </motion.div>
        ) : null}
      </div>

      <Spec project={project} />
      <HeroMedia hero={project.hero} />
    </header>
  );
}
