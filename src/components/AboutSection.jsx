import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Flame, Layers, Terminal } from 'lucide-react';
import { ABOUT_PARAGRAPHS } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-3xl"
        >
          <span className="eyebrow-pill mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF69B4]" />
            <span>01 // STORY &amp; PHILOSOPHY</span>
          </span>
          <h2
            id="about-heading"
            className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
          >
            A LITTLE{' '}
            <span className="text-gradient-electric">ABOUT ME</span>
          </h2>
        </motion.div>

        {/* Split-Screen Editorial Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Side — Narrative Text with Animated Reveals */}
          <div className="relative space-y-5 lg:col-span-7">
            {/* Glowing pink vertical narrative accent rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 hidden w-[2px] rounded-full bg-gradient-to-b from-[#FF1493] via-[#FF69B4]/45 to-transparent sm:block"
            />

            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`sm:pl-7 ${
                  idx === 0
                    ? 'font-display text-xl leading-snug font-semibold text-white sm:text-2xl'
                    : idx === 5
                    ? 'rounded-2xl border border-[#FF1493]/30 bg-gradient-to-r from-[#FF1493]/14 via-[#240019]/75 to-transparent p-5 text-base leading-relaxed text-white sm:ml-7 sm:pl-5 sm:text-lg'
                    : 'text-base leading-relaxed text-[#D6A3C2] sm:text-[1.06rem]'
                }`}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Right Side — Creative Visual Composition */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* Outer animated pink gradient border wrapper */}
            <div className="relative rounded-[28px] bg-gradient-to-br from-[#FF69B4]/55 via-[#FF1493]/25 to-[#FF00A8]/55 p-[1.5px] shadow-[0_24px_70px_-20px_rgba(255,20,147,0.42)]">
              <div className="relative overflow-hidden rounded-[26.5px] bg-gradient-to-b from-[#2A0220] via-[#1C0015] to-[#13000F] p-6 sm:p-8">
                {/* Ambient internal glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#FF1493]/25 blur-[75px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#FF00A8]/20 blur-[70px]"
                />

                {/* Top Identity Bar */}
                <div className="relative flex items-center justify-between border-b border-[#FF69B4]/18 pb-5">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF69B4] uppercase">
                      PROFILE // MATRIX
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      Sharon Robinson
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF1493]/45 bg-[#FF1493]/15 font-display text-lg font-extrabold text-white shadow-[0_0_20px_rgba(255,20,147,0.45)]">
                    SR
                  </div>
                </div>

                {/* Abstract Architectural Code × Athletics Venn Graphic */}
                <div className="relative my-7 flex items-center justify-center">
                  <svg
                    viewBox="0 0 340 190"
                    className="h-auto w-full max-w-[330px]"
                    role="img"
                    aria-label="Visual diagram showing intersection of Code and Athletics fueling Discipline, Curiosity, and Perseverance"
                  >
                    <defs>
                      <radialGradient id="aboutOrb1" cx="40%" cy="40%" r="65%">
                        <stop offset="0%" stopColor="#FF69B4" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#FF1493" stopOpacity="0.06" />
                      </radialGradient>
                      <radialGradient id="aboutOrb2" cx="60%" cy="40%" r="65%">
                        <stop offset="0%" stopColor="#FF00A8" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#800050" stopOpacity="0.06" />
                      </radialGradient>
                    </defs>

                    {/* Orbit guide */}
                    <ellipse
                      cx="170"
                      cy="95"
                      rx="145"
                      ry="72"
                      fill="none"
                      stroke="rgba(255,105,180,0.16)"
                      strokeDasharray="4 6"
                    />

                    {/* Left Circle: Code */}
                    <circle
                      cx="124"
                      cy="95"
                      r="66"
                      fill="url(#aboutOrb1)"
                      stroke="rgba(255,105,180,0.5)"
                      strokeWidth="1.2"
                    />
                    {/* Right Circle: Athletics */}
                    <circle
                      cx="216"
                      cy="95"
                      r="66"
                      fill="url(#aboutOrb2)"
                      stroke="rgba(255,20,147,0.55)"
                      strokeWidth="1.2"
                    />

                    {/* Intersection Glow Core */}
                    <circle cx="170" cy="95" r="24" fill="rgba(255,20,147,0.28)" />
                    <circle
                      cx="170"
                      cy="95"
                      r="6"
                      fill="#FFFFFF"
                    />

                    {/* Labels */}
                    <text
                      x="92"
                      y="92"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="1.6"
                      fontFamily="Syne, sans-serif"
                    >
                      CODE
                    </text>
                    <text
                      x="92"
                      y="108"
                      textAnchor="middle"
                      fill="#D6A3C2"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Curiosity
                    </text>

                    <text
                      x="248"
                      y="92"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="1.6"
                      fontFamily="Syne, sans-serif"
                    >
                      TRACK
                    </text>
                    <text
                      x="248"
                      y="108"
                      textAnchor="middle"
                      fill="#D6A3C2"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Discipline
                    </text>

                    <text
                      x="170"
                      y="174"
                      textAnchor="middle"
                      fill="#FF88CA"
                      fontSize="9"
                      letterSpacing="2.2"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      PERSEVERANCE × EXPERIMENTATION
                    </text>
                  </svg>
                </div>

                {/* Floating Tech & Mindset Pillars */}
                <div className="relative grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: Terminal,
                      label: 'Practice First',
                      value: 'Learn by Building',
                    },
                    {
                      icon: Cpu,
                      label: 'Program',
                      value: 'B.Tech CS • Yr 1',
                    },
                    {
                      icon: Flame,
                      label: 'Athlete Grit',
                      value: 'Debug Under Pressure',
                    },
                    {
                      icon: Layers,
                      label: 'Mindset',
                      value: 'Curious & Creative',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-[#FF69B4]/16 bg-[#240019]/75 p-3.5 transition-colors hover:border-[#FF1493]/45"
                      >
                        <Icon className="mb-2 h-4 w-4 text-[#FF69B4]" />
                        <p className="font-mono text-[10px] tracking-[0.14em] text-[#D6A3C2] uppercase">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-white">{item.value}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Subtle floating geometric accent behind bottom-right */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [-6, 8, -6] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-4 -bottom-4 -z-10 h-24 w-24 rounded-3xl border border-[#FF1493]/35 bg-[#FF1493]/12 blur-[1px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
