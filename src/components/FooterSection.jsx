import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#FF69B4]/16 bg-[#13000F]/85 pt-24 pb-12">
      {/* Subtle animated pink glowing ambient halo */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.42, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #FF1493 0%, #FF00A8 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Memorable Editorial Thank You Statement */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="eyebrow-pill mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#FF69B4]" />
            <span>END OF TRANSMISSION</span>
          </span>

          <h2 className="font-display text-4xl leading-[1.04] font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
            THANK YOU FOR{' '}
            <span className="text-gradient-pink">EXPLORING MY WORLD.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#D6A3C2] sm:text-xl">
            Every great journey begins with curiosity. This is just the beginning of mine.
          </p>

          <p className="mt-3 font-editorial text-2xl italic text-[#FF8AC8] sm:text-3xl">
            Stay curious. Keep building. Keep creating.
          </p>

          <p className="mt-5 font-display text-base font-bold tracking-[0.14em] text-white uppercase">
            — Sharon Robinson
          </p>
        </motion.div>

        {/* Bottom Navigation Bar + Back to Top */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-[#FF69B4]/16 pt-8 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="font-display text-lg font-extrabold tracking-[0.12em] text-white">
              SHARON<span className="text-[#FF1493]">.</span>
            </span>
            <p className="text-xs text-[#D6A3C2]/80">
              Copyright © 2026 Sharon Robinson. All rights reserved.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#D6A3C2]">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About', id: 'about' },
                { label: 'Projects', id: 'projects' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className="transition-colors hover:text-[#FF88CA]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                {SOCIAL_LINKS.github ? (
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#FF88CA]"
                  >
                    GitHub
                  </a>
                ) : (
                  <a
                    href="#github"
                    onClick={(e) => scrollToSection(e, 'github')}
                    className="transition-colors hover:text-[#FF88CA]"
                  >
                    GitHub
                  </a>
                )}
              </li>
            </ul>
          </nav>

          <MagneticButton
            onClick={scrollToTop}
            ariaLabel="Back to top"
            className="gap-2 rounded-full border border-[#FF69B4]/35 bg-[#FF1493]/14 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase hover:border-[#FF1493] hover:bg-[#FF1493]/28"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#FF69B4]" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
