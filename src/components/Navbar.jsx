import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);

      const scrollPos = window.scrollY + 180;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            current = item.id;
          }
        }
      }

      // Snap to contact if near bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = id === 'home' ? 0 : -92;
      const targetY = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <>
      {/* Top scroll progress glow bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#FF69B4] via-[#FF1493] to-[#FF00A8] shadow-[0_0_12px_#FF1493]"
      />

      <header className="fixed top-4 right-0 left-0 z-40 px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled
              ? 'border border-[#FF69B4]/25 bg-[#1A0014]/82 shadow-[0_14px_45px_-14px_rgba(0,0,0,0.85),0_0_30px_-10px_rgba(255,20,147,0.3)] backdrop-blur-xl'
              : 'border border-[#FF69B4]/14 bg-[#240019]/55 backdrop-blur-md'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="group flex items-center gap-1 font-display text-xl font-extrabold tracking-[0.12em] text-white transition-transform duration-300 hover:scale-[1.02]"
          >
            <span>SHARON</span>
            <span className="inline-block text-[#FF1493] drop-shadow-[0_0_12px_rgba(255,20,147,0.95)] transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-[#D6A3C2] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#FF1493]/50 bg-gradient-to-r from-[#FF1493]/24 via-[#FF00A8]/18 to-[#FF69B4]/20 shadow-[0_0_20px_-4px_rgba(255,20,147,0.65)]"
                      />
                    )}
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF69B4] shadow-[0_0_8px_#FF1493]" />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#FF69B4]/25 bg-[#FF1493]/10 text-white transition-colors hover:border-[#FF1493]/60 hover:bg-[#FF1493]/20 lg:hidden"
          >
            <span className="flex w-5 flex-col items-end gap-[5px]">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7, width: '20px' } : { rotate: 0, y: 0, width: '20px' }}
                transition={{ duration: 0.28 }}
                className="block h-[2px] rounded-full bg-white"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="block h-[2px] w-3.5 rounded-full bg-[#FF69B4]"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7, width: '20px' } : { rotate: 0, y: 0, width: '20px' }}
                transition={{ duration: 0.28 }}
                className="block h-[2px] rounded-full bg-white"
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Animated Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#13000F]/96 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/3 right-[-15%] h-72 w-72 rounded-full bg-[#FF1493]/25 blur-[110px]"
            />

            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * idx + 0.08, duration: 0.35 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={`group flex items-center justify-between rounded-2xl border px-5 py-4 transition-all ${
                          isActive
                            ? 'border-[#FF1493]/55 bg-[#FF1493]/16 text-white shadow-[0_0_24px_-6px_rgba(255,20,147,0.5)]'
                            : 'border-white/5 bg-white/[0.02] text-[#D6A3C2] hover:border-[#FF69B4]/30 hover:text-white'
                        }`}
                      >
                        <span className="font-display text-xl font-bold tracking-wide">
                          {item.label}
                        </span>
                        <span className="font-mono text-xs text-[#FF69B4]">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-[#FF69B4]/15 pt-5 font-mono text-xs tracking-widest text-[#D6A3C2]/80 uppercase">
              Sharon Robinson — Newton School of Technology
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
