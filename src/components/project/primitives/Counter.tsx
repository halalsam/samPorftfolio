'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

interface CounterProps {
  value: number | string;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/** Counts up once when scrolled into view. Non-numeric values render as-is.
 *  The final value is the only real text: it's transparent, holds the width,
 *  and is what screen readers, crawlers and copy-paste get. The moving number
 *  is drawn over it from a data attribute, so it never doubles the text. */
export default function Counter({ value, decimals = 0, prefix = '', suffix = '', className = '' }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Vertical inset only: a horizontal one would hide numbers at the start of
  // a line (inside the left 15%) from the observer, leaving them at 0.
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const numeric = typeof value === 'number';
  const [shown, setShown] = useState<number | string>(numeric ? 0 : value);

  useEffect(() => {
    if (typeof value !== 'number' || !inView) return;
    const controls = animate(0, value, {
      duration: Math.min(2.2, 0.9 + Math.log10(Math.max(value, 1)) * 0.35),
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(v),
    });
    return () => controls.stop();
  }, [inView, numeric, value]);

  const format = (v: number | string) =>
    typeof v === 'number'
      ? v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : v;

  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className}`}>
      <span className="opacity-0">
        {prefix}
        {format(value)}
        {suffix}
      </span>
      <span
        aria-hidden
        data-shown={`${prefix}${format(shown)}${suffix}`}
        className="absolute inset-0 whitespace-pre before:content-[attr(data-shown)]"
      />
    </span>
  );
}
