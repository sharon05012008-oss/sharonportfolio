import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_ROLES } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import PinkGlassOrb from './PinkGlassOrb';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Editorial Column */}
        <div className="relative z-10 flex flex-col items-start lg:col-span-7">
          {/* Eyebrow + Main Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow-pill mb-5"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF1493] shadow-[0_0_10px_#FF1493]" />
            <span>HEY, I&apos;M SHARON ROBINSON.</span>
          </motion.div>

          {/* Huge Animated Headline */}
          <h1 className="max-w-full font-display text-[clamp(1.65rem,7.1vw,2.45rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.03] md:text-6xl xl:text-[4.1rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                ENGINEERING MY
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <span className="text-gradient-pink">JOURNEY,</span>{' '}
                <span className="font-editorial font-normal italic text-[#FF88CA]">one line</span>
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                OF CODE AT A TIME.
              </motion.span>
            </span>
          </h1>

          {/* Dynamic Animated Cycling Roles */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.18em] text-[#D6A3C2] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#FF1493]" />
              <span>Currently</span>
            </span>
            <div className="relative flex h-10 min-w-[260px] items-center overflow-hidden rounded-full border border-[#FF1493]/40 bg-[#FF1493]/12 px-4 shadow-[0_0_26px_-8px_rgba(255,20,147,0.55)] sm:min-w-[295px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_ROLES[roleIndex]}
                  initial={{ y: 22, opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -22, opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-sm font-bold tracking-wide text-white sm:text-base"
                >
                  {HERO_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Short Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#D6A3C2] sm:text-lg"
          >
            I am a first-year B.Tech Computer Science student at Newton School of Technology,
            passionate about technology, programming, and exploring creative ideas that bring
            purposeful software to life.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              onClick={(e) => scrollTo(e, 'projects')}
              className="group gap-2.5 rounded-full bg-gradient-to-r from-[#FF1493] via-[#FF00A8] to-[#FF69B4] px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-[0_0_32px_-4px_rgba(255,20,147,0.85)] transition-shadow hover:shadow-[0_0_44px_-2px_rgba(255,0,168,0.95)] sm:text-base"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              onClick={(e) => scrollTo(e, 'contact')}
              className="group gap-2.5 rounded-full border border-[#FF69B4]/40 bg-[#240019]/70 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition-colors hover:border-[#FF1493] hover:bg-[#FF1493]/18 sm:text-base"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 text-[#FF69B4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>

          {/* Subtle role pills legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#FF69B4]/15 pt-5 font-mono text-[11px] tracking-[0.16em] text-[#D6A3C2]/80 uppercase"
          >
            <span>01 // CS STUDENT</span>
            <span className="text-[#FF1493]">•</span>
            <span>02 // NATIONAL ATHLETE</span>
            <span className="text-[#FF1493]">•</span>
            <span>03 // CURIOUS BUILDER</span>
          </motion.div>
        </div>

        {/* Right 3D Visual Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <PinkGlassOrb />
        </motion.div>
      </div>

      {/* Scroll Indicator at Bottom */}
      <motion.a
        href="#about"
        onClick={(e) => scrollTo(e, 'about')}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        aria-label="Scroll to About Me section"
        className="group mx-auto mt-10 flex flex-col items-center gap-2 text-[#D6A3C2]/80 transition-colors hover:text-white lg:mt-4"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">Scroll to explore</span>
        <div className="relative h-11 w-[1.5px] overflow-hidden rounded-full bg-[#FF69B4]/20">
          <motion.div
            animate={{ y: ['-100%', '220%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-5 w-full rounded-full bg-gradient-to-b from-transparent via-[#FF1493] to-[#FF69B4]"
          />
        </div>
      </motion.a>
    </section>
  );
}
