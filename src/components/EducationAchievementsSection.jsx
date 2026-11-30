import React from 'react';
import { motion } from 'framer-motion';
import { Award, Crown, ExternalLink, GraduationCap, Medal, Shield, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_LIST, EDUCATION_TIMELINE } from '../data/portfolioData';

const ICON_MAP = {
  trophy: Trophy,
  medal: Medal,
  shield: Shield,
  award: Award,
  crown: Crown,
  sparkles: Sparkles,
};

export default function EducationAchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-3xl"
        >
          <span className="eyebrow-pill mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF69B4]" />
            <span>04 // MILESTONES &amp; CREDENTIALS</span>
          </span>
          <h2
            id="achievements-heading"
            className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
          >
            EDUCATION &amp;{' '}
            <span className="text-gradient-electric">CERTIFICATIONS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column — Elegant Education Timeline */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#FF1493]/40 bg-[#FF1493]/15 text-[#FF69B4]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl font-bold text-white">Education</h3>
            </div>

            <div className="relative space-y-6 pl-7">
              {/* Glowing vertical timeline line */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[11px] w-[2px] rounded-full bg-gradient-to-b from-[#FF1493] via-[#FF69B4]/55 to-[#FF69B4]/10"
              />

              {EDUCATION_TIMELINE.map((edu, idx) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="glass-card glass-card-hover relative rounded-3xl p-6"
                >
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-7 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border ${
                      edu.current
                        ? 'border-[#FF69B4] bg-[#FF1493] shadow-[0_0_16px_#FF1493]'
                        : 'border-[#FF69B4]/50 bg-[#240019]'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] tracking-wider uppercase ${
                        edu.current
                          ? 'border border-[#FF1493]/50 bg-[#FF1493]/20 text-white'
                          : 'border border-[#FF69B4]/25 bg-white/[0.04] text-[#D6A3C2]'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 font-medium text-[#FF88CA]">{edu.credential}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#D6A3C2]">{edu.details}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column — Premium Certificate-Style Cards */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#FF00A8]/40 bg-[#FF00A8]/15 text-[#FF69B4]">
                <Award className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                Achievements &amp; Certifications
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ACHIEVEMENTS_LIST.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] || Award;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="group glass-card glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
                  >
                    {/* Subtle certificate corner filigree */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-3 h-8 w-8 rounded-tr-xl border-t border-r border-[#FF69B4]/30 transition-colors group-hover:border-[#FF1493]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 left-3 h-8 w-8 rounded-bl-xl border-b border-l border-[#FF69B4]/20 transition-colors group-hover:border-[#FF69B4]/55"
                    />

                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FF1493]/35 bg-gradient-to-br from-[#FF1493]/25 to-[#240019] text-[#FF69B4] shadow-[0_0_24px_-6px_rgba(255,20,147,0.55)] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF69B4] uppercase">
                          {item.category}
                        </span>
                        <h4 className="mt-1 font-display text-lg leading-snug font-bold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-xs text-[#D6A3C2]">{item.subtitle}</p>
                      </div>
                    </div>

                    {item.link && (
                      <div className="mt-4 border-t border-[#FF69B4]/14 pt-3.5">
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#FF1493]/45 bg-[#FF1493]/16 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white transition-all hover:border-[#FF69B4] hover:bg-[#FF1493] hover:shadow-[0_0_20px_-4px_rgba(255,20,147,0.85)]"
                        >
                          <span>{item.linkLabel || 'View Document'}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
