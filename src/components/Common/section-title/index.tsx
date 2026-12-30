'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { slideUpTitle } from '@/animation/anim';

/** The home page's section titles ("You deal with me.", "Reviews"): bold,
 *  wrapping between words, each letter rising out of its own mask once in view. */
export default function SectionTitle({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const words = text.split(/\s+/);
  return (
    <h2 ref={ref} aria-label={text} className={`flex flex-wrap gap-x-[0.22em] text-[12vw] font-bold leading-[1.1] tracking-tight sm:text-[8vw] ${className}`}>
      {words.map((word, w) => {
        const before = words.slice(0, w).join('').length;
        return (
          <span key={w} aria-hidden className="inline-flex">
            {word.split('').map((char, i) => (
              <span key={i} className="relative inline-flex overflow-hidden">
                <motion.span className="inline-block" variants={slideUpTitle} custom={before + i} initial="initial" animate={inView ? 'open' : 'initial'}>
                  {char}
                </motion.span>
              </span>
            ))}
          </span>
        );
      })}
    </h2>
  );
}
