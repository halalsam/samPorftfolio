'use client';

import { PiArrowBendRightDownThin, PiArrowUpRightThin } from 'react-icons/pi';
import SectionTitle from '@/components/Common/section-title';
import MagneticButton from '@/components/Common/magnetic-button';
import { Draw, Rise } from '@/components/ui/reveal';
import type { Testimonial } from '@/lib/testimonials';

const FOCUS = 'outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-signal';
const UNDERLINE =
  'relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 motion-reduce:after:transition-none';

/** Who said it: name over role, then the project in grey. */
function Person({ t }: { t: Testimonial }) {
  return (
    <div className="flex flex-col gap-1 text-base">
      <span className="font-medium text-white">{t.name}</span>
      {t.role ? <span className="text-white/70">{t.role}</span> : null}
      {t.project ? <span className="text-sm text-white/45">{t.project}</span> : null}
    </div>
  );
}

/** The newest review, set large with the opening mark hung in the margin so
 *  the text keeps a clean left edge. Long reviews step down a size. */
function Lead({ t }: { t: Testimonial }) {
  const long = t.quote.length > 220;
  return (
    <figure className="grid grid-cols-12 gap-x-6 gap-y-10">
      <blockquote
        className={`col-span-12 text-balance font-light leading-[1.14] tracking-[-0.02em] text-white lg:col-span-9 lg:col-start-4 ${
          long ? 'text-[clamp(1.5rem,2.6vw,2.5rem)]' : 'text-[clamp(1.875rem,4vw,3.75rem)]'
        }`}
      >
        <p className="pl-[0.45em] lg:pl-0">
          <span aria-hidden className="relative">
            <span className="absolute right-full top-0 pr-[0.06em] text-signal">“</span>
          </span>
          <Rise text={t.quote} stagger={0.015} />
          <span aria-hidden className="text-signal">”</span>
        </p>
      </blockquote>
      <div className="col-span-12 lg:col-span-9 lg:col-start-4">
        <Person t={t} />
      </div>
    </figure>
  );
}

/** Every other review: a row on the work list's hairlines, the person on the
 *  left column, their words across the rest. Still — rows never fade in. */
function Row({ t, index }: { t: Testimonial; index: number }) {
  return (
    <li>
      <Draw className="h-px w-full text-white/15" delay={Math.min(index, 6) * 0.05} />
      <figure className="grid grid-cols-12 gap-x-6 gap-y-5 py-9 sm:py-11">
        <div className="order-2 col-span-12 lg:order-0 lg:col-span-3">
          <Person t={t} />
        </div>
        <blockquote className="order-1 col-span-12 text-pretty text-[clamp(1.25rem,1.8vw,1.75rem)] font-light leading-[1.35] text-white/85 lg:order-0 lg:col-span-8 lg:col-start-5">
          <p>“{t.quote}”</p>
        </blockquote>
      </figure>
    </li>
  );
}

/** The way in for the next client: one line and one button. */
function Invite({ href, empty }: { href: string; empty: boolean }) {
  const external = /^https?:/.test(href);
  return (
    <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8 pt-10 sm:pt-12">
      <div className="col-span-12 lg:col-span-7">
        <p className={`text-balance font-light leading-[1.2] text-white ${empty ? 'text-[clamp(1.875rem,4vw,3.75rem)]' : 'text-[clamp(1.5rem,2.6vw,2.5rem)]'}`}>
          Built something with me? Tell me how it went.
        </p>
        <p className="mt-4 max-w-[46ch] text-base text-white/70">
          Seven short questions, about two minutes. I only publish what you say I can, and only with the name you choose.
        </p>
      </div>
      <div className="col-span-12 lg:col-span-5 lg:justify-self-end">
        <MagneticButton>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className={`group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-base text-white transition-[background-color,color,border-color,transform] duration-300 hover:border-white hover:bg-white hover:text-black active:scale-[0.97] motion-reduce:transition-none ${FOCUS}`}
          >
            <span aria-hidden className="h-2 w-2 rounded-full bg-signal" />
            <span className={`${UNDERLINE} group-focus-visible:after:scale-x-100`}>Write a review</span>
            <PiArrowUpRightThin aria-hidden className="text-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            {external ? <span className="sr-only">(opens a Google Form in a new tab)</span> : null}
          </a>
        </MagneticButton>
      </div>
    </div>
  );
}

export default function Testimonials({ items, formUrl }: { items: Testimonial[]; formUrl: string }) {
  const [lead, ...rest] = items;
  return (
    <section id="reviews" className="my-24 scroll-mt-24">
      <div className="flex flex-col justify-between sm:flex-row sm:items-end">
        <SectionTitle text="Reviews" />
        <p className="flex items-center gap-x-5 text-xl sm:pb-[1.2vw]">
          <span>from the people I&rsquo;ve built for</span>
          <PiArrowBendRightDownThin aria-hidden className="text-3xl" />
        </p>
      </div>

      {lead ? (
        <div className="mt-12 sm:mt-20">
          <Lead t={lead} />
        </div>
      ) : null}

      {rest.length ? (
        <ul className="mt-20 sm:mt-28">
          {rest.map((t, i) => (
            <Row key={`${t.name}-${i}`} t={t} index={i} />
          ))}
        </ul>
      ) : null}

      <div className={rest.length ? '' : 'mt-16 sm:mt-24'}>
        <Draw className="h-px w-full text-white/15" />
        <Invite href={formUrl} empty={!lead} />
      </div>
    </section>
  );
}
