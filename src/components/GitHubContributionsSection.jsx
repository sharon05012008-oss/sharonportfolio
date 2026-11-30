import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown, Database, GitPullRequest, Layers, Sparkles } from 'lucide-react';
import { PR_CONTRIBUTIONS } from '../data/portfolioData';

// Decorative pink GitHub-style contribution matrix (no fabricated calendar dates)
const MATRIX_PATTERN = [
  [1, 2, 0, 3, 2, 1, 0, 2, 4, 2, 1, 3, 2, 0, 2, 3, 4, 2],
  [0, 1, 2, 4, 1, 2, 3, 1, 2, 3, 4, 1, 0, 2, 3, 2, 1, 3],
  [2, 3, 1, 2, 4, 3, 1, 0, 3, 2, 1, 4, 3, 2, 1, 4, 3, 2],
  [1, 0, 3, 2, 1, 4, 2, 3, 1, 4, 2, 1, 2, 3, 4, 1, 2, 4],
  [2, 1, 2, 3, 2, 0, 3, 2, 4, 1, 3, 2, 4, 1, 2, 3, 2, 1],
];

const LEVEL_STYLES = [
  'bg-[#2C0321] border-[#FF69B4]/10',
  'bg-[#5A063E] border-[#FF69B4]/20',
  'bg-[#990B63] border-[#FF69B4]/30',
  'bg-[#D81082] border-[#FF69B4]/45',
  'bg-[#FF1493] border-[#FFB8DE]/70 shadow-[0_0_12px_rgba(255,20,147,0.75)]',
];

function AnimatedCounter({ target = 10 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frame;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return (
    <span
      ref={ref}
      className="font-display text-7xl leading-none font-extrabold tracking-tight text-white drop-shadow-[0_0_28px_rgba(255,20,147,0.65)] sm:text-8xl"
    >
      {value}
    </span>
  );
}

export default function GitHubContributionsSection() {
  const [expandedCode, setExpandedCode] = useState(PR_CONTRIBUTIONS[0].taskCode);

  const toggleItem = (code) => {
    setExpandedCode((prev) => (prev === code ? null : code));
  };

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="relative scroll-mt-32 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-4xl"
        >
          <span className="eyebrow-pill mb-4">
            <GitPullRequest className="h-3.5 w-3.5 text-[#FF1493]" />
            <span>05 // GITHUB CONTRIBUTIONS — MY 10 PR JOURNEY</span>
          </span>
          <h2
            id="github-heading"
            className="font-display text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.45rem]"
          >
            10 TASKS. 10 PULL REQUESTS.{' '}
            <span className="text-gradient-pink">ONE LEARNING JOURNEY.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base text-[#D6A3C2] sm:text-lg">
            Learning by building, contributing, experimenting, and improving one task at a time.
          </p>
        </motion.div>

        {/* Top Summary Banner: Animated Counter + Progress Bar + Pink Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="glass-card relative mb-10 overflow-hidden rounded-[28px] p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#FF1493]/25 blur-[95px]"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Large Animated 10 Counter */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-7 lg:col-span-5">
              <div className="flex items-baseline gap-2">
                <AnimatedCounter target={10} />
                <span className="font-mono text-2xl font-bold text-[#FF69B4]">/10</span>
              </div>
              <div className="mt-3 sm:mt-0">
                <p className="font-display text-xl font-bold text-white">
                  Tasks Completed
                </p>
                <p className="font-display text-lg font-semibold text-[#FF88CA]">
                  Pull Requests Raised
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#D6A3C2]/80 uppercase">
                  R41-T021 → R41-T030
                </p>
              </div>
            </div>

            {/* Glowing Pink Contribution Grid Aesthetic */}
            <div className="lg:col-span-7">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] text-[#D6A3C2]">
                <span className="flex items-center gap-2 uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF69B4]" />
                  <span>Contribution Pulse Matrix</span>
                </span>
                <span className="text-[#FF88CA]">100% Milestone Progress</span>
              </div>

              {/* Pink Squares Graph */}
              <div
                aria-hidden="true"
                className="overflow-x-auto rounded-2xl border border-[#FF69B4]/18 bg-[#140010]/85 p-3.5"
              >
                <div className="grid min-w-[440px] gap-1.5">
                  {MATRIX_PATTERN.map((row, rIdx) => (
                    <div key={rIdx} className="grid grid-cols-18 gap-1.5">
                      {row.map((lvl, cIdx) => (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          className={`aspect-square rounded-[4px] border transition-transform duration-300 hover:scale-125 ${LEVEL_STYLES[lvl]}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Glowing Pink Progress Bar */}
              <div className="mt-4">
                <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#FF69B4]/25 bg-[#13000F]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#FF69B4] via-[#FF1493] to-[#FF00A8] shadow-[0_0_18px_#FF1493]"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#D6A3C2]/80 uppercase">
                  <span>10 of 10 Tasks Completed</span>
                  <span>10 Pull Requests Raised</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* All 10 Expandable Task / PR Cards */}
        <div className="space-y-3.5">
          {PR_CONTRIBUTIONS.map((item, idx) => {
            const isOpen = expandedCode === item.taskCode;
            return (
              <motion.div
                key={item.taskCode}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.04 }}
                className={`glass-card overflow-hidden rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? 'border-[#FF1493]/55 shadow-[0_0_32px_-12px_rgba(255,20,147,0.45)]'
                    : 'hover:border-[#FF69B4]/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.taskCode)}
                  aria-expanded={isOpen}
                  aria-controls={`pr-panel-${item.taskCode}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center">
                    {/* Numbered Milestone Pill */}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold transition-colors ${
                        isOpen
                          ? 'border-[#FF1493] bg-[#FF1493] text-white shadow-[0_0_16px_rgba(255,20,147,0.8)]'
                          : 'border-[#FF69B4]/30 bg-[#FF1493]/12 text-[#FF88CA]'
                      }`}
                    >
                      {String(item.index).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs leading-relaxed font-medium break-words text-white sm:text-sm">
                        {item.title}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#FF1493]/35 bg-[#FF1493]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FFB8DE]">
                          <GitPullRequest className="h-3 w-3 text-[#FF69B4]" />
                          <span>{item.prNumber ? `${item.prNumber} Raised` : 'Pull Request Raised'}</span>
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#D6A3C2]">
                          {item.dataset}
                        </span>
                        <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#D6A3C2] sm:inline-block">
                          {item.model}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FF69B4] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`pr-panel-${item.taskCode}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#FF69B4]/16 bg-[#140010]/60 px-5 py-5 sm:px-6">
                        <p className="text-sm leading-relaxed text-[#D6A3C2] sm:text-[15px]">
                          {item.description}
                        </p>
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div className="flex items-center gap-2.5 rounded-xl border border-[#FF69B4]/15 bg-[#240019]/75 px-3.5 py-2.5">
                            <Database className="h-4 w-4 text-[#FF69B4]" />
                            <div>
                              <p className="font-mono text-[10px] text-[#D6A3C2]/75 uppercase">Dataset</p>
                              <p className="text-xs font-semibold text-white">{item.dataset}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 rounded-xl border border-[#FF69B4]/15 bg-[#240019]/75 px-3.5 py-2.5">
                            <Layers className="h-4 w-4 text-[#FF69B4]" />
                            <div>
                              <p className="font-mono text-[10px] text-[#D6A3C2]/75 uppercase">Approach</p>
                              <p className="text-xs font-semibold text-white">{item.model}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 rounded-xl border border-[#FF69B4]/15 bg-[#240019]/75 px-3.5 py-2.5">
                            <GitPullRequest className="h-4 w-4 text-[#FF69B4]" />
                            <div>
                              <p className="font-mono text-[10px] text-[#D6A3C2]/75 uppercase">Focus Area</p>
                              <p className="text-xs font-semibold text-white">{item.focus}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
