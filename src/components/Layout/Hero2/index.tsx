'use client';
import { slideUpTitle } from '@/animation/anim';
import { useScroll, useTransform, motion, type MotionValue } from 'framer-motion';
import React, { useRef } from 'react';
import Link from 'next/link';
import localFont from 'next/font/local';
import MagneticButton from '@/components/Common/magnetic-button';

const thunder = localFont({
  src: '../../../fonts/Thunder/Thunder-BlackLC.otf',
});
const Hero2 = () => {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [5, 2]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 3]);

  return (
    <section
      ref={container}
      id="hero"
      className="mb-[-100svh] overflow-hidden py-0"
    >
      <div className="section-padding  top-0 flex h-svh w-full justify-center sm:items-center ">
        <motion.svg
          width="1186"
          height="1186"
          viewBox="0 0 1186 1186"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className=" pointer-events-none absolute bottom-[12%] z-0 w-[70%] opacity-5 sm:w-3/5 lg:w-2/5"
          style={{ y, scale, willChange: 'transform' }}
        >
          <circle
            cx="593"
            cy="593"
            r="593"
            fill="url(#paint0_linear_4949_267)"
          ></circle>
          <defs>
            <linearGradient
              id="paint0_linear_4949_267"
              x1="593"
              y1="0"
              x2="593"
              y2="1186"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#DDDDD5"></stop>
              <stop offset="1" stopColor="#DDDDD5" stopOpacity="0"></stop>
            </linearGradient>
          </defs>
        </motion.svg>

        <div className="flex h-full w-full items-center justify-center">
          <Text scrollYProgress={scrollYProgress} />
        </div>
      </div>
      <div></div>
      <div className="h-svh"></div>
    </section>
  );
};

export default Hero2;

const Text = ({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) => {
  const scale = useTransform(scrollYProgress, [0.1, 1], [1, 0.6]);
  const y = useTransform(scrollYProgress, [0, 0.8], [3, 1]);
  const heroTitle = 'SAM';
  const heroHeadline = 'I build apps and websites.';
  const heroPara = 'You bring the idea. I design it, build it, ship it and keep it running.';
  return (
    <motion.div
      style={{ scale, y, willChange: 'transform' }}
      className=" z-10   "
    >
      <div className="hero-title1 flex h-full w-full flex-col px-10 text-[35vw] leading-tight sm:mb-0 sm:items-center sm:text-[20vw]">
        <MagneticButton>
          <div role="img" aria-label="Sam" className="flex justify-center">
            {heroTitle.split('').map((word, index) => {
              return (
                <motion.span
                  key={index}
                  variants={slideUpTitle}
                  initial="initial"
                  animate="open"
                  exit="closed"
                  className={`hero-title relative flex text-end font-medium  ${thunder.className}`}
                >
                  <span className=" inline-block text-end">{word}</span>
                </motion.span>
              );
            })}
          </div>
        </MagneticButton>

        <div className="hero-para1 relative -mt-2 flex w-full flex-col items-center gap-2 sm:-mt-6 sm:gap-3">
          <h1 className="hero-para text-balance text-center text-[clamp(26px,7.5vw,34px)] font-semibold leading-tight text-white sm:text-[clamp(30px,3vw,52px)]">
            {heroHeadline}
          </h1>
          <motion.p
            variants={slideUpTitle}
            initial="initial"
            animate="open"
            exit="closed"
            className="text-secondary-100 hero-para relative mx-auto max-w-[44ch] text-balance py-1 text-center text-[clamp(15px,4.2vw,20px)] font-medium leading-snug sm:max-w-[40ch] sm:text-[clamp(16px,1.5vw,24px)]"
          >
            {heroPara}
          </motion.p>
          <div className="hero-para pb-2 pt-4 text-base">
            <MagneticButton>
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-base text-white outline-hidden transition-[background-color,color,border-color] duration-300 hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black motion-reduce:transition-none"
              >
                <span aria-hidden className="h-2 w-2 rounded-full bg-signal" />
                Tell me what you want built
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
